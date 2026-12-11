// Asset: artisan_clay_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted ceramic folk clay flute with raised finger-hole rings, fipple window, kiln-stamp medallion, wooden display cradle & skinned hemp tassel.

export const meta = {
    id: 'artisan_clay_flute',
    name: 'Artisan Clay Flute',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'showcase_relic'],
    sceneTags: ['flute', 'clay', 'ceramic', 'ocarina', 'instrument', 'loot', 'pickup', 'folk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'celadon_jade', 'cobalt_folk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.04 },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        hasCordTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Folk Flute',
            values: { glazeStyle: 'terracotta', accentColor: '', fluteLength: 0.48, hasDisplayCradle: true, hasCordTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Clay Whistle',
            values: { glazeStyle: 'terracotta', accentColor: '', fluteLength: 0.36, hasDisplayCradle: false, hasCordTassel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Celadon Concert Flute',
            values: { glazeStyle: 'celadon_jade', accentColor: '', fluteLength: 0.60, hasDisplayCradle: true, hasCordTassel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Spirit-Song Relic Flute',
            values: { glazeStyle: 'cobalt_folk', accentColor: '#00E5FF', fluteLength: 0.52, hasDisplayCradle: true, hasCordTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Traveler Bare Flute',
            values: { glazeStyle: 'cobalt_folk', accentColor: '#FF9E2C', fluteLength: 0.44, hasDisplayCradle: false, hasCordTassel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['painted_ceramic_ocarina', 'woven_reed_panpipes', 'carved_bamboo_xiao', 'traveler_bard_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['terracotta', 'celadon_jade', 'cobalt_folk'], 'terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.36, 0.60, 0.48);
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const hasCordTassel = options.hasCordTassel !== undefined ? Boolean(options.hasCordTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, fluteLength, hasDisplayCradle, hasCordTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: nightMode ? 'epic' : 'rare'
    });

    const PALETTES = {
        terracotta: {
            clay: '#C66B47', glaze: '#2B6E6C', brass: '#D4A24C',
            wood: '#5E3B22', cord: '#DEC89E', felt: '#A93542', rune: '#FF9E2C'
        },
        celadon_jade: {
            clay: '#86AE9B', glaze: '#2E594A', brass: '#D8B05A',
            wood: '#4E3423', cord: '#E8DEC8', felt: '#8F2D3C', rune: '#5CE8B5'
        },
        cobalt_folk: {
            clay: '#DDD3C4', glaze: '#284C8F', brass: '#CFA04E',
            wood: '#523624', cord: '#C9AE82', felt: '#264478', rune: '#00E5FF'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.terracotta;
    const runeHex = resolveHex(accentColor, pal.rune);
    const glazeHex = accentColor ? resolveHex(accentColor, pal.glaze) : pal.glaze;

    const len = fluteLength * S;
    const halfLen = len * 0.5;
    const rBody = 0.033 * S;
    const rBell = 0.052 * S;
    const rMouth = 0.017 * S;
    const plinthH = 0.032 * S;
    const cradleLift = hasDisplayCradle ? 0.088 * S : rBell;

    const L = strictLayout({
        S, len, halfLen, rBody, rBell, rMouth,
        plinthH,
        plinthW: Math.max(0.24 * S, len * 0.62),
        plinthD: 0.135 * S,
        fluteY: cradleLift,
        fippleX: -halfLen + len * 0.21,
        runeX: -halfLen + len * 0.31,
        cordX: halfLen - len * 0.20,
        sealX: halfLen - len * 0.11,
        holeTiltRad: 0.30
    });

    const matClay = makeMat('mat_clay_body', 'stone_mineral', {
        color: pal.clay, roughness: 0.84, metalness: 0.0,
        microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGlaze = makeMat('mat_clay_glaze', 'primary_surface', {
        color: glazeHex, roughness: 0.18, metalness: 0.06,
        clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matBore = makeMat('mat_bore_dark', 'secondary_trim', {
        color: '#231A17', roughness: 0.92, metalness: 0.0
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_wood_cradle', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matCord = makeMat('mat_cloth_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_rune_glow', 'emissive_core', {
        color: runeHex, roughness: 0.16, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matKilnSeal = makeCanvasDecal('mat_kiln_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F2E5CE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E3222';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9E4229';
        ctx.lineWidth = w * 0.032;
        for (let k = 0; k < 3; k++) {
            const wy = cy + (k - 1) * w * 0.16;
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.48, wy);
            ctx.quadraticCurveTo(cx - r * 0.16, wy - w * 0.08, cx, wy);
            ctx.quadraticCurveTo(cx + r * 0.16, wy + w * 0.08, cx + r * 0.48, wy);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2516';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F4DFB6';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOLK CLAY FLUTE', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.terracotta;
        const gHex = applied.accentColor ? rHex(applied.accentColor, p.glaze) : p.glaze;
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
        if (matByName.mat_clay_glaze) matByName.mat_clay_glaze.color.set(gHex);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_wood_cradle) matByName.mat_wood_cradle.color.set(p.wood);
        if (matByName.mat_cloth_cord) matByName.mat_cloth_cord.color.set(p.cord);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(rColor);
            setDayEmissive(matByName.mat_rune_glow, rColor, 0.25);
            setNightEmissive(matByName.mat_rune_glow, rColor, 1.45);
        }
    });

    const profilePairs = [
        [0, -L.halfLen],
        [L.rMouth * 0.72, -L.halfLen],
        [L.rMouth, -L.halfLen + L.len * 0.04],
        [L.rBody * 0.90, -L.halfLen + L.len * 0.11],
        [L.rBody * 1.12, -L.halfLen + L.len * 0.18],
        [L.rBody * 1.10, -L.halfLen + L.len * 0.26],
        [L.rBody * 0.98, -L.halfLen + L.len * 0.32],
        [L.rBody * 1.03, 0],
        [L.rBody * 1.07, L.halfLen - L.len * 0.24],
        [L.rBody * 0.96, L.halfLen - L.len * 0.16],
        [L.rBell * 0.88, L.halfLen - L.len * 0.07],
        [L.rBell, L.halfLen - L.len * 0.018],
        [L.rBell * 0.96, L.halfLen],
        [L.rBell * 0.74, L.halfLen],
        [L.rBell * 0.62, L.halfLen - L.len * 0.09],
        [0, L.halfLen - L.len * 0.095]
    ];

    const evalFluteR = (x) => {
        for (let i = 0; i < profilePairs.length - 4; i++) {
            const [r0, y0] = profilePairs[i];
            const [r1, y1] = profilePairs[i + 1];
            if (x >= y0 && x <= y1 && y1 > y0) {
                const t = (x - y0) / (y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rBody;
    };

    const fluteGroup = makeGroup('flute_assembly');
    fluteGroup.position.set(0, L.fluteY, 0);
    animGroup.add(fluteGroup);

    const bodyGeo = makeLatheProfile(profilePairs, 22);
    const bodyMesh = markNamedPart(makeMesh('flute_clay_body', bodyGeo, matClay));
    bodyMesh.rotation.z = -Math.PI * 0.5;
    fluteGroup.add(bodyMesh);
    bodyGeo.dispose();

    const borePlugGeo = makeLatheProfile([
        [0, L.halfLen - L.len * 0.092],
        [L.rBell * 0.60, L.halfLen - L.len * 0.092],
        [L.rBell * 0.68, L.halfLen - L.len * 0.024],
        [0, L.halfLen - L.len * 0.024]
    ], 16);
    const borePlug = makeMesh('flute_inner_bore_dark', borePlugGeo, matBore, false);
    borePlug.rotation.z = -Math.PI * 0.5;
    fluteGroup.add(borePlug);
    borePlugGeo.dispose();

    const beakGeo = makeRoundedBox(0.044 * S, L.rMouth * 1.38, L.rMouth * 1.85, 0.006 * S, 2, 2.4);
    const beakMesh = markNamedPart(makeMesh('flute_mouthpiece_beak', beakGeo, matGlaze));
    beakMesh.position.set(-L.halfLen + 0.018 * S, 0, 0);
    fluteGroup.add(beakMesh);
    beakGeo.dispose();

    const windwayGeo = makeRoundedBox(0.010 * S, L.rMouth * 0.42, L.rMouth * 0.92, 0.002 * S, 1, 2.2);
    const windwayMesh = makeMesh('flute_mouth_windway', windwayGeo, matBore, false);
    windwayMesh.position.set(-L.halfLen - 0.001 * S, 0, 0);
    fluteGroup.add(windwayMesh);
    windwayGeo.dispose();

    const cosT = Math.cos(L.holeTiltRad);
    const sinT = Math.sin(L.holeTiltRad);
    const rAtFipple = evalFluteR(L.fippleX);

    const fippleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.3));
    const fippleFrame = markNamedPart(makeMesh('flute_fipple_frame', fippleFrameGeo, matGlaze));
    fippleFrame.position.set(L.fippleX, (rAtFipple - 0.002 * S) * cosT, (rAtFipple - 0.002 * S) * sinT);
    fippleFrame.rotation.x = L.holeTiltRad;
    fluteGroup.add(fippleFrame);
    fippleFrameGeo.dispose();

    const fippleHoleGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.013 * S, 0.002 * S, 1, 2.2);
    const fippleHole = makeMesh('flute_fipple_window', fippleHoleGeo, matBore, false);
    fippleHole.position.set(L.fippleX, (rAtFipple + 0.002 * S) * cosT, (rAtFipple + 0.002 * S) * sinT);
    fippleHole.rotation.x = L.holeTiltRad;
    fluteGroup.add(fippleHole);
    fippleHoleGeo.dispose();

    const holeFracs = [0.39, 0.455, 0.52, 0.60, 0.665, 0.725];
    const holeScaleList = [1.0, 1.04, 0.96, 1.02, 0.98, 0.86];
    for (let i = 0; i < holeFracs.length; i++) {
        const hx = -L.halfLen + L.len * holeFracs[i];
        const rSurf = evalFluteR(hx);
        const rHole = 0.0092 * S * holeScaleList[i];
        const ringGeo = makeLatheProfile([
            [rHole * 0.68, -0.004 * S],
            [rHole * 1.48, -0.004 * S],
            [rHole * 1.42, 0.0038 * S],
            [rHole * 0.76, 0.0044 * S],
            [rHole * 0.68, -0.004 * S]
        ], 14);
        const ringMesh = makeMesh(`flute_hole_ring_${i + 1}`, ringGeo, matGlaze);
        ringMesh.position.set(hx, rSurf * cosT, rSurf * sinT);
        ringMesh.rotation.x = L.holeTiltRad;
        fluteGroup.add(ringMesh);
        ringGeo.dispose();

        const boreGeo = makeLatheProfile([
            [0, -0.003 * S], [rHole * 0.78, -0.003 * S],
            [rHole * 0.78, 0.0024 * S], [0, 0.0024 * S]
        ], 12);
        const boreMesh = makeMesh(`flute_hole_bore_${i + 1}`, boreGeo, matBore, false);
        boreMesh.position.set(hx, rSurf * cosT, rSurf * sinT);
        boreMesh.rotation.x = L.holeTiltRad;
        fluteGroup.add(boreMesh);
        boreGeo.dispose();
    }

    const thumbX = -L.halfLen + L.len * 0.425;
    const rThumbSurf = evalFluteR(thumbX);
    const rThumb = 0.0085 * S;
    const thumbRingGeo = makeLatheProfile([
        [rThumb * 0.68, -0.004 * S], [rThumb * 1.45, -0.004 * S],
        [rThumb * 1.38, 0.0036 * S], [rThumb * 0.74, 0.0042 * S],
        [rThumb * 0.68, -0.004 * S]
    ], 14);
    const thumbRing = markNamedPart(makeMesh('flute_thumb_hole_ring', thumbRingGeo, matGlaze));
    thumbRing.position.set(thumbX, -rThumbSurf * 0.35, -rThumbSurf * 0.93);
    thumbRing.rotation.x = -Math.PI * 0.61;
    fluteGroup.add(thumbRing);
    thumbRingGeo.dispose();

    const thumbBoreGeo = makeLatheProfile([
        [0, -0.003 * S], [rThumb * 0.76, -0.003 * S],
        [rThumb * 0.76, 0.0022 * S], [0, 0.0022 * S]
    ], 12);
    const thumbBore = makeMesh('flute_thumb_hole_bore', thumbBoreGeo, matBore, false);
    thumbBore.position.set(thumbX, -rThumbSurf * 0.35, -rThumbSurf * 0.93);
    thumbBore.rotation.x = -Math.PI * 0.61;
    fluteGroup.add(thumbBore);
    thumbBoreGeo.dispose();

    const bandDefs = [
        { name: 'flute_glaze_band_upper', x0: -L.halfLen + L.len * 0.275, x1: -L.halfLen + L.len * 0.345, mat: matGlaze, bump: 0.0032 * S },
        { name: 'flute_glaze_band_bell', x0: L.halfLen - L.len * 0.145, x1: L.halfLen - L.len * 0.055, mat: matGlaze, bump: 0.0034 * S },
        { name: 'flute_brass_ferrule_upper', x0: -L.halfLen + L.len * 0.125, x1: -L.halfLen + L.len * 0.155, mat: matBrass, bump: 0.0042 * S },
        { name: 'flute_brass_ferrule_bell', x0: L.halfLen - L.len * 0.048, x1: L.halfLen - L.len * 0.022, mat: matBrass, bump: 0.0044 * S }
    ];
    for (const bd of bandDefs) {
        const r0 = evalFluteR(bd.x0);
        const r1 = evalFluteR(bd.x1);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [r0 - 0.002 * S, bd.x0],
            [r0 + bd.bump, bd.x0 + 0.0025 * S],
            [r1 + bd.bump, bd.x1 - 0.0025 * S],
            [r1 - 0.002 * S, bd.x1]
        ], 20));
        const bandMesh = markNamedPart(makeMesh(bd.name, bandGeo, bd.mat));
        bandMesh.rotation.z = -Math.PI * 0.5;
        fluteGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', fluteGroup, [L.runeX, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    });
    const rRuneBand = evalFluteR(L.runeX) + 0.0038 * S;
    const runeGeo = makeRoundedBox(0.011 * S, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pip = makeMesh(`flute_rune_inlay_${i + 1}`, runeGeo, matRune, false);
        pip.position.set(0, Math.cos(ang) * rRuneBand, Math.sin(ang) * rRuneBand);
        pip.rotation.x = ang;
        corePivot.add(pip);
    }
    runeGeo.dispose();

    const rSealSurf = evalFluteR(L.sealX);
    const sealTabletGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.019 * S, 0.005 * S], [0.016 * S, 0.007 * S], [0, 0.007 * S]
    ], 16);
    const sealTablet = markNamedPart(makeMesh('flute_kiln_seal_tablet', sealTabletGeo, matClay));
    sealTablet.position.set(L.sealX, 0.003 * S, rSealSurf - 0.002 * S);
    sealTablet.rotation.x = Math.PI * 0.5;
    fluteGroup.add(sealTablet);
    sealTabletGeo.dispose();

    mountSurfaceDecal('flute_kiln_seal_decal', sealTablet, matKilnSeal, [0.028 * S, 0.028 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: sealTablet
    });

    if (hasCordTassel) {
        const rCordBase = evalFluteR(L.cordX) + 0.0042 * S;
        const cordPts = [];
        const turns = 3;
        const steps = 28;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = t * Math.PI * 2 * turns;
            const cx = L.cordX + (t - 0.5) * 0.024 * S;
            cordPts.push([cx, Math.sin(ang) * rCordBase, Math.cos(ang) * rCordBase]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 24, 6);
        fluteGroup.add(markNamedPart(makeMesh('flute_cord_wrap', cordGeo, matCord)));
        cordGeo.dispose();

        const knotGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const knotMesh = makeMesh('flute_cord_knot', knotGeo, matCord);
        knotMesh.position.set(L.cordX, -rCordBase * 0.32, rCordBase * 0.96);
        fluteGroup.add(knotMesh);
        knotGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, -0.010 * S], [0.011 * S, -0.006 * S], [0.012 * S, 0],
            [0.011 * S, 0.006 * S], [0, 0.010 * S]
        ], 12);
        const beadMesh = markNamedPart(makeMesh('flute_ceramic_bead', beadGeo, matGlaze));
        beadMesh.position.set(L.cordX + 0.016 * S, -rCordBase * 0.42, rCordBase * 1.12);
        beadMesh.rotation.z = -Math.PI * 0.35;
        fluteGroup.add(beadMesh);
        beadGeo.dispose();

        const tasselAnchor = [L.cordX + 0.026 * S, -rCordBase * 0.46, rCordBase * 1.18];
        const tasselPivot = makeBonePivot('tassel_pivot', fluteGroup, tasselAnchor, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
        });
        const maxDrop = hasDisplayCradle ? 0.042 * S : 0.014 * S;
        const tasselPts = [
            [0, 0, 0],
            [0.026 * S, -maxDrop * 0.42, 0.016 * S],
            [0.056 * S, -maxDrop * 0.80, 0.024 * S],
            [0.088 * S, -maxDrop, 0.018 * S]
        ];
        const tasselRig = makeSkinnedTube('flute_hemp_tassel', tasselPts, [0.0055 * S, 0.0095 * S, 0.011 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
        });
        markNamedPart(tasselRig.mesh);
    }

    if (hasDisplayCradle) {
        const cradleGroup = makeGroup('display_cradle_assembly');
        animGroup.add(cradleGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.64, L.plinthD, 0.007 * S, 2, 2.35));
        const baseMesh = markNamedPart(makeMesh('cradle_plinth_base', baseGeo, matWood));
        baseMesh.position.set(0, L.plinthH * 0.32, 0);
        cradleGroup.add(baseMesh);
        baseGeo.dispose();

        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.022 * S, L.plinthH * 0.44, L.plinthD - 0.022 * S, 0.006 * S, 2, 2.3));
        const deckMesh = makeMesh('cradle_plinth_deck', deckGeo, matWood);
        deckMesh.position.set(0, L.plinthH * 0.78, 0);
        cradleGroup.add(deckMesh);
        deckGeo.dispose();

        const forkXs = [-L.plinthW * 0.34, L.plinthW * 0.34];
        for (const [fi, fx] of forkXs.entries()) {
            const rSeat = evalFluteR(fx) + 0.003 * S;
            const forkTopY = L.fluteY + rSeat * 0.35;
            const forkBotY = L.plinthH * 0.72;
            const saddleY = L.fluteY - rSeat;
            const forkPts = [
                [-0.036 * S, forkBotY],
                [0.036 * S, forkBotY],
                [0.044 * S, forkTopY],
                [0.030 * S, forkTopY],
                [rSeat * 0.92, saddleY + rSeat * 0.38],
                [0, saddleY],
                [-rSeat * 0.92, saddleY + rSeat * 0.38],
                [-0.030 * S, forkTopY],
                [-0.044 * S, forkTopY]
            ];
            const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.020 * S, 0.0035 * S, { axis: 'x', bevelSegments: 2 }));
            const forkMesh = markNamedPart(makeMesh(`cradle_fork_${fi === 0 ? 'l' : 'r'}`, forkGeo, matWood));
            forkMesh.position.set(fx, 0, 0);
            cradleGroup.add(forkMesh);
            forkGeo.dispose();

            const feltPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.42 + (k / 8) * Math.PI * 0.84;
                feltPts.push([fx, L.fluteY - Math.cos(a) * (rSeat - 0.001 * S), Math.sin(a) * (rSeat - 0.001 * S)]);
            }
            const feltGeo = makeTaperedTube(feltPts, 0.0055 * S, 10, 6, { profile: 'strap', aspect: 1.8 });
            cradleGroup.add(makeMesh(`cradle_felt_pad_${fi === 0 ? 'l' : 'r'}`, feltGeo, matFelt));
            feltGeo.dispose();
        }

        const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        const cornerX = L.plinthW * 0.44;
        const cornerZ = L.plinthD * 0.40;
        let studIdx = 0;
        for (const sx of [-cornerX, cornerX]) {
            for (const sz of [-cornerZ, cornerZ]) {
                studIdx++;
                const stud = makeMesh(`cradle_brass_stud_${studIdx}`, studGeo, matBrass);
                stud.position.set(sx, L.plinthH * 0.64, sz);
                stud.rotation.y = (rand() - 0.5) * 0.2;
                cradleGroup.add(stud);
            }
        }
        studGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.2));
        const plaqueMesh = markNamedPart(makeMesh('cradle_brass_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, L.plinthH * 0.34, L.plinthD * 0.5 + 0.002 * S);
        cradleGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('cradle_plaque_decal', plaqueMesh, matPlaqueDecal, [0.084 * S, 0.018 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025, parent: plaqueMesh
        });
    }

    addSocket('pickup_center', animGroup, [0, L.fluteY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [-L.halfLen * 0.14, L.fluteY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_clay_flute_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}