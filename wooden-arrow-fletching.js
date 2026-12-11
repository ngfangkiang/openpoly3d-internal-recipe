// Asset: wooden_arrow_fletching | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: #7 projectile_ammo | Rig: projectile_flight | 4-Stage Wooden Arrow with Helical Fletching

export const meta = {
    id: 'wooden_arrow_fletching',
    name: 'Wooden Arrow with Fletching',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'arrow', 'wooden', 'fletching', 'ranger', 'broadhead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_forest', options: ['ranger_forest', 'royal_crimson', 'ash_hunter'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'broadhead', options: ['broadhead', 'bodkin', 'barbed_hunter'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.70, max: 1.06, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasRuneBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Broadhead',
            values: { colorway: 'ranger_forest', warheadStyle: 'broadhead', shaftLength: 0.88, finCount: 3, hasRuneBand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Bodkin Bolt',
            values: { colorway: 'ash_hunter', warheadStyle: 'bodkin', shaftLength: 0.70, finCount: 3, hasRuneBand: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand War Arrow',
            values: { colorway: 'royal_crimson', warheadStyle: 'barbed_hunter', shaftLength: 1.06, finCount: 4, hasRuneBand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Rune Arrow',
            values: { colorway: 'ranger_forest', warheadStyle: 'broadhead', shaftLength: 0.94, finCount: 3, hasRuneBand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Fletch Hunter',
            values: { colorway: 'royal_crimson', warheadStyle: 'barbed_hunter', shaftLength: 0.82, finCount: 4, hasRuneBand: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ranger_longbow', 'leather_back_quiver', 'feathered_hunting_bolt', 'wooden_archery_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_forest', 'royal_crimson', 'ash_hunter'], 'ranger_forest');
    const warheadStyle = pick(options.warheadStyle, ['broadhead', 'bodkin', 'barbed_hunter'], 'broadhead');
    const shaftLength = clamp(options.shaftLength, 0.70, 1.06, 0.88);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasRuneBand = options.hasRuneBand !== undefined ? Boolean(options.hasRuneBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasRuneBand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasRuneBand ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        ranger_forest: {
            head: '#B8C4D0', collar: '#D4A24C', shaft: '#9C6B3F', wrap: '#5A3A22',
            vane: '#3B8C5A', vaneCock: '#FFF6E5', nock: '#E2C285', crest: '#C93B4B', glow: '#00E5FF'
        },
        royal_crimson: {
            head: '#DCE4EC', collar: '#E2B454', shaft: '#7D4E2A', wrap: '#3B2820',
            vane: '#C93B4B', vaneCock: '#FFF6E5', nock: '#F2E5C6', crest: '#D4A24C', glow: '#FF9E2C'
        },
        ash_hunter: {
            head: '#687380', collar: '#9B8258', shaft: '#B5895A', wrap: '#463124',
            vane: '#E8E0D0', vaneCock: '#C95A3B', nock: '#52473E', crest: '#3A414A', glow: '#5EEAD4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_forest;

    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.0135 * S,
        rCollar: 0.0235 * S,
        rNock: 0.0175 * S,
        headLen: (warheadStyle === 'bodkin' ? 0.215 : 0.195) * S,
        collarLen: 0.078 * S,
        vaneLen: 0.185 * S,
        vaneH: 0.048 * S
    });

    const matHead = makeMat('mat_arrow_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCollar = makeMat('mat_arrow_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matShaft = makeMat('mat_arrow_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_arrow_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.80, metalness: 0.03, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_arrow_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matVaneCock = makeMat('mat_arrow_vane_cock', 'cloth_accent', {
        color: pal.vaneCock, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matNock = makeMat('mat_arrow_nock', 'organic_skin', {
        color: pal.nock, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone', aoAxis: 'radial_y'
    });
    const matCrest = makeMat('mat_arrow_crest', 'primary_surface', {
        color: pal.crest, roughness: 0.52, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_arrow_rune', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_forest;
        if (matByName.mat_arrow_head) matByName.mat_arrow_head.color.set(p.head);
        if (matByName.mat_arrow_collar) matByName.mat_arrow_collar.color.set(p.collar);
        if (matByName.mat_arrow_shaft) matByName.mat_arrow_shaft.color.set(p.shaft);
        if (matByName.mat_arrow_wrap) matByName.mat_arrow_wrap.color.set(p.wrap);
        if (matByName.mat_arrow_vane) matByName.mat_arrow_vane.color.set(p.vane);
        if (matByName.mat_arrow_vane_cock) matByName.mat_arrow_vane_cock.color.set(p.vaneCock);
        if (matByName.mat_arrow_nock) matByName.mat_arrow_nock.color.set(p.nock);
        if (matByName.mat_arrow_crest) matByName.mat_arrow_crest.color.set(p.crest);
        if (matByName.mat_arrow_rune) {
            matByName.mat_arrow_rune.color.set(p.glow);
            setDayEmissive(matByName.mat_arrow_rune, p.glow, 0.35);
            setNightEmissive(matByName.mat_arrow_rune, p.glow, 1.50);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.036 * S;
    const shaftEndZ = L.halfL - L.headLen;

    // Stage 3: Tapered Wooden Shaft
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.88, shaftStartZ],
        [L.rShaft * 0.98, shaftStartZ + 0.10 * S],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 1.08, shaftEndZ + 0.01 * S],
        [0, shaftEndZ + 0.01 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    const woodShaft = markNamedPart(makeMesh('arrow_wood_shaft', shaftGeo, matShaft));
    spinPivot.add(woodShaft);
    shaftGeo.dispose();

    // Stage 2: Sculpted Ferrule Collar, Stepped Rings, Rivets & Recessed Flanks
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.02, 0],
        [L.rCollar * 0.94, 0.014 * S],
        [L.rCollar, L.collarLen * 0.56],
        [L.rCollar * 0.78, L.collarLen],
        [0, L.collarLen]
    ], 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('arrow_ferrule_collar', collarGeo, matCollar));
    collar.position.set(0, 0, shaftEndZ - L.collarLen * 0.58);
    spinPivot.add(collar);
    collarGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [L.rShaft * 0.98, 0],
        [L.rCollar * 1.08, 0.004 * S],
        [L.rCollar * 1.08, 0.012 * S],
        [L.rShaft * 0.98, 0.016 * S]
    ], 12);
    collarRingGeo.rotateX(Math.PI * 0.5);
    for (const [ri, rz] of [[1, shaftEndZ - L.collarLen * 0.52], [2, shaftEndZ + L.collarLen * 0.24]]) {
        const ring = makeMesh(`arrow_ferrule_ring_${ri}`, collarRingGeo, matCollar);
        ring.position.set(0, 0, rz);
        spinPivot.add(ring);
    }
    collarRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`arrow_ferrule_rivet_${i + 1}`, rivetGeo, matHead);
        rivet.position.set(Math.cos(a) * L.rCollar * 0.92, Math.sin(a) * L.rCollar * 0.92, shaftEndZ - L.collarLen * 0.18);
        spinPivot.add(rivet);
    }
    rivetGeo.dispose();

    const recessGeo = makeRecessedPanel(0.016 * S, 0.042 * S, 0.012 * S, 0.003 * S, 0.006 * S, 0.0018 * S);
    for (const [si, sgn] of [[1, 1], [2, -1]]) {
        const rec = makeMesh(`arrow_collar_recess_${si}`, recessGeo, matCollar);
        rec.position.set(sgn * L.rCollar * 0.88, 0, shaftEndZ - L.collarLen * 0.18);
        rec.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        spinPivot.add(rec);
    }
    recessGeo.dispose();

    // Stage 1: Sculpted Warhead (Broadhead / Bodkin / Barbed Hunter)
    if (warheadStyle === 'bodkin') {
        const bodkinGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.036 * S, 0.050 * S, 0.034 * S, 0.34), 0.18);
        bodkinGeo.rotateX(Math.PI * 0.5);
        const headCore = markNamedPart(makeMesh('arrow_warhead_core', bodkinGeo, matHead));
        headCore.position.set(0, 0, shaftEndZ);
        spinPivot.add(headCore);
        bodkinGeo.dispose();

        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.028 * S, -0.008 * S], [0.016 * S, 0.068 * S], [0, 0.115 * S]
        ], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const flange = makeMesh(`arrow_bodkin_flange_${i + 1}`, flangeGeo, matHead);
            flange.rotation.order = 'ZYX';
            flange.rotation.set(Math.PI * 0.5, 0, a);
            flange.position.set(0, 0, shaftEndZ + 0.018 * S);
            spinPivot.add(flange);
        }
        flangeGeo.dispose();
    } else if (warheadStyle === 'barbed_hunter') {
        const hunterGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.060 * S, 0.086 * S, 0.022 * S, 0.40), 0.18);
        hunterGeo.rotateX(Math.PI * 0.5);
        const headCore = markNamedPart(makeMesh('arrow_warhead_core', hunterGeo, matHead));
        headCore.position.set(0, 0, shaftEndZ);
        spinPivot.add(headCore);
        hunterGeo.dispose();

        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S], [0.064 * S, -0.042 * S], [0.048 * S, 0.028 * S], [0, 0.095 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.036 * S, -0.022 * S], [0.024 * S, 0.020 * S], [0, 0.048 * S]
        ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const barb = makeMesh(`arrow_hunter_barb_${tag}`, barbGeo, matHead);
            barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            barb.position.set(0, 0, shaftEndZ + 0.048 * S);
            spinPivot.add(barb);

            const spur = makeMesh(`arrow_hunter_spur_${tag}`, spurGeo, matCollar);
            spur.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
            spur.position.set(0, 0, shaftEndZ + 0.026 * S);
            spinPivot.add(spur);
        }
        barbGeo.dispose();
        spurGeo.dispose();
    } else {
        const broadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.056 * S, 0.078 * S, 0.022 * S, 0.44), 0.16);
        broadGeo.rotateX(Math.PI * 0.5);
        const headCore = markNamedPart(makeMesh('arrow_warhead_core', broadGeo, matHead));
        headCore.position.set(0, 0, shaftEndZ);
        spinPivot.add(headCore);
        broadGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.010 * S], [0.054 * S, -0.026 * S], [0.042 * S, 0.032 * S], [0, 0.088 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        const fullerGeo = makeRoundedBox(0.006 * S, 0.008 * S, 0.095 * S, 0.002 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(`arrow_broadhead_wing_${tag}`, wingGeo, matHead);
            wing.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            wing.position.set(0, 0, shaftEndZ + 0.045 * S);
            spinPivot.add(wing);

            const fuller = makeMesh(`arrow_warhead_fuller_${tag}`, fullerGeo, matCollar);
            fuller.position.set(0, sgn * 0.009 * S, shaftEndZ + 0.068 * S);
            spinPivot.add(fuller);
        }
        wingGeo.dispose();
        fullerGeo.dispose();
    }

    // Stage 3B: Spiral Sinew / Leather Wraps, Cresting Bands & Inlay Ribs
    const fwdWrapPts = [];
    for (let k = 0; k <= 22; k++) {
        const t = k / 22;
        const ang = t * Math.PI * 5;
        const r = L.rShaft + 0.0032 * S;
        fwdWrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, shaftEndZ - L.collarLen * 0.55 - 0.11 * S + t * 0.11 * S]);
    }
    const fwdWrapGeo = makeTaperedTube(fwdWrapPts, 0.0052 * S, 22, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('arrow_sinew_wrap_fwd', fwdWrapGeo, matWrap)));
    fwdWrapGeo.dispose();

    const fletchStartZ = shaftStartZ + 0.026 * S;
    const aftWrapPts = [];
    for (let k = 0; k <= 16; k++) {
        const t = k / 16;
        const ang = t * Math.PI * 4;
        const r = L.rShaft + 0.003 * S;
        aftWrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, fletchStartZ + L.vaneLen - 0.012 * S + t * 0.042 * S]);
    }
    const aftWrapGeo = makeTaperedTube(aftWrapPts, 0.0046 * S, 16, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('arrow_sinew_wrap_aft', aftWrapGeo, matWrap)));
    aftWrapGeo.dispose();

    const crestBandGeo = makeLatheProfile([
        [L.rShaft * 0.98, 0],
        [L.rShaft * 1.18, 0.003 * S],
        [L.rShaft * 1.18, 0.017 * S],
        [L.rShaft * 0.98, 0.020 * S]
    ], 12);
    crestBandGeo.rotateX(Math.PI * 0.5);
    const crestBaseZ = fletchStartZ + L.vaneLen + 0.044 * S;
    for (const [bi, offsetZ, bMat] of [[1, 0, matCrest], [2, 0.030 * S, matCollar], [3, 0.060 * S, matCrest]]) {
        const band = makeMesh(`arrow_crest_band_${bi}`, crestBandGeo, bMat);
        band.position.set(0, 0, crestBaseZ + offsetZ);
        spinPivot.add(band);
    }
    crestBandGeo.dispose();

    const fluteGeo = makeRoundedBox(0.0042 * S, 0.0042 * S, 0.19 * S, 0.0018 * S, 1, 2.5);
    for (const [fi, sgn] of [[1, 1], [2, -1]]) {
        const flute = makeMesh(`arrow_shaft_flute_${fi}`, fluteGeo, matCollar);
        flute.position.set(sgn * (L.rShaft + 0.0008 * S), 0, 0.02 * S);
        spinPivot.add(flute);
    }
    fluteGeo.dispose();

    const matStencil = makeCanvasDecal('mat_arrow_crest_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, h * 0.10, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.72, w, h * 0.18);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.15, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.85, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.70);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 128, height: 64, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('arrow_crest_decal', collar, matStencil, [0.022 * S, 0.026 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: spinPivot
    });

    // Stage 4: Helical Parabolic Feather Fletching (4.5° Cant) + Quills + Recessed Horn Nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.90, 0],
        [L.vaneLen, L.vaneH * 0.36],
        [L.vaneLen * 0.84, L.vaneH * 0.88],
        [L.vaneLen * 0.56, L.vaneH],
        [L.vaneLen * 0.44, L.vaneH * 0.68],
        [L.vaneLen * 0.32, L.vaneH * 0.92],
        [L.vaneLen * 0.12, L.vaneH * 0.56],
        [0.012 * S, L.vaneH * 0.18]
    ], 0.0055 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.0035 * S }));

    const quillGeo = makeRoundedBox(0.0048 * S, 0.0052 * S, L.vaneLen * 0.96, 0.002 * S, 1, 2.4);

    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vaneMat = i === 0 ? matVaneCock : matVane;
        const vane = markNamedPart(makeMesh(`arrow_fletching_vane_${i + 1}`, vaneGeo, vaneMat));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.078, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.84, Math.sin(ang) * L.rShaft * 0.84, fletchStartZ);
        spinPivot.add(vane);

        const quill = makeMesh(`arrow_fletching_quill_${i + 1}`, quillGeo, matNock);
        quill.rotation.order = 'ZYX';
        quill.rotation.set(0.078, 0, ang);
        quill.position.set(
            Math.cos(ang) * (L.rShaft * 0.96),
            Math.sin(ang) * (L.rShaft * 0.96),
            fletchStartZ + L.vaneLen * 0.48
        );
        spinPivot.add(quill);
    }
    vaneGeo.dispose();
    quillGeo.dispose();

    const nockLashGeo = makeLatheProfile([
        [L.rShaft * 0.88, 0],
        [L.rShaft * 1.16, 0.004 * S],
        [L.rShaft * 1.16, 0.018 * S],
        [L.rShaft * 0.90, 0.022 * S]
    ], 12);
    nockLashGeo.rotateX(Math.PI * 0.5);
    const nockLashing = makeMesh('arrow_nock_lashing', nockLashGeo, matWrap);
    nockLashing.position.set(0, 0, shaftStartZ + 0.006 * S);
    spinPivot.add(nockLashing);
    nockLashGeo.dispose();

    const nockCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rNock * 0.88, 0],
        [L.rNock, 0.012 * S],
        [L.rShaft * 0.96, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    nockCollarGeo.rotateX(Math.PI * 0.5);
    const nockCollar = makeMesh('arrow_nock_collar', nockCollarGeo, matNock);
    nockCollar.position.set(0, 0, shaftStartZ - 0.018 * S);
    spinPivot.add(nockCollar);
    nockCollarGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rNock * 1.9, L.rNock * 1.9, 0.036 * S, 0.0045 * S, 0.020 * S, 0.0028 * S);
    const rearNock = markNamedPart(makeMesh('arrow_rear_nock', nockGeo, matNock));
    rearNock.rotation.y = Math.PI;
    rearNock.position.set(0, 0, shaftStartZ - 0.016 * S);
    spinPivot.add(rearNock);
    nockGeo.dispose();

    // Optional Localized Rune Energy Band (core_pivot)
    if (hasRuneBand) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, shaftEndZ - L.collarLen * 0.35], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.0048 * S, 8, 18);
        corePivot.add(makeMesh('arrow_rune_ring', ringGeo, matGlow, false));
        ringGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const shard = makeMesh(`arrow_rune_gem_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(Math.cos(a) * 0.044 * S, Math.sin(a) * 0.044 * S, 0);
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.034 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}