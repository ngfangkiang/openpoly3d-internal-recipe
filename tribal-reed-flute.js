// Asset: tribal_reed_flute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Vinyl-Chibi Shamanic Reed Flute

export const meta = {
    id: 'tribal_reed_flute',
    name: 'Tribal Reed Flute',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'tribal_relic'],
    sceneTags: ['flute', 'reed', 'tribal', 'instrument', 'shaman', 'loot', 'pickup', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        reedStyle: { type: 'select', group: 'style', default: 'sunbaked_bamboo', options: ['sunbaked_bamboo', 'smoked_ebony', 'river_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.64, step: 0.04 },
        hasSpiritTotem: { type: 'boolean', group: 'structure', default: true },
        hasCarvedCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shaman Reed Flute',
            values: { reedStyle: 'sunbaked_bamboo', accentColor: '', fluteLength: 0.54, hasSpiritTotem: true, hasCarvedCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Pocket Pipe',
            values: { reedStyle: 'river_jade', accentColor: '', fluteLength: 0.40, hasSpiritTotem: false, hasCarvedCradle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Ceremonial Flute',
            values: { reedStyle: 'smoked_ebony', accentColor: '', fluteLength: 0.64, hasSpiritTotem: true, hasCarvedCradle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Spirit Song Glow',
            values: { reedStyle: 'smoked_ebony', accentColor: '#00E5FF', fluteLength: 0.56, hasSpiritTotem: true, hasCarvedCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Field Flute',
            values: { reedStyle: 'sunbaked_bamboo', accentColor: '#FF9E2C', fluteLength: 0.52, hasSpiritTotem: true, hasCarvedCradle: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tribal_war_drum', 'shaman_spirit_totem', 'woven_reed_basket', 'tribal_bone_rattle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeFaceted, makeFeatherGeo, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const reedStyle = pick(options.reedStyle, ['sunbaked_bamboo', 'smoked_ebony', 'river_jade'], 'sunbaked_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.40, 0.64, 0.54);
    const hasSpiritTotem = options.hasSpiritTotem !== undefined ? Boolean(options.hasSpiritTotem) : true;
    const hasCarvedCradle = options.hasCarvedCradle !== undefined ? Boolean(options.hasCarvedCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ reedStyle, accentColor, fluteLength, hasSpiritTotem, hasCarvedCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        sunbaked_bamboo: { reed: '#C99652', dark: '#3A2516', sinew: '#5A3A22', bone: '#EDE0C8', brass: '#D4A24C', gem: '#00D4C8', feather: '#C93B4B', cradle: '#6E4726' },
        smoked_ebony: { reed: '#4B372B', dark: '#1F1510', sinew: '#7A4C2A', bone: '#E6D6BC', brass: '#DFAC52', gem: '#FF9E2C', feather: '#2F6FD6', cradle: '#3D271A' },
        river_jade: { reed: '#6E9468', dark: '#283826', sinew: '#5C4028', bone: '#F0E6D2', brass: '#C89B4B', gem: '#56E39F', feather: '#D95D39', cradle: '#59422B' }
    };
    const pal = PALETTES[reedStyle] || PALETTES.sunbaked_bamboo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const len = fluteLength * S;
    const halfLen = len * 0.5;
    const rTube = 0.024 * S;
    const rBell = rTube * 1.46;
    const rMouth = rTube * 0.80;
    const fluteY = hasCarvedCradle ? 0.132 * S : rBell + 0.004 * S;

    const L = strictLayout({
        S, len, halfLen, rTube, rBell, rMouth, fluteY,
        rHole: 0.0072 * S,
        rGem: 0.0155 * S,
        holeTiltRad: 0.28,
        cradleSpanX: halfLen * 0.56,
        cradleBaseH: 0.022 * S,
        totemX: -halfLen * 0.50,
        charmX: halfLen * 0.44
    });

    const matReed = makeMat('mat_reed_body', 'wood_natural', {
        color: pal.reed, roughness: 0.56, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_reed_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.88, metalness: 0.0, microKind: 'bark'
    });
    const matSinew = makeMat('mat_sinew_wrap', 'cloth_accent', {
        color: pal.sinew, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBone = makeMat('mat_carved_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.44, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_tribal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_spirit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFeather = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.feather, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.76, metalness: 0.0
    });
    const matCradle = makeMat('mat_cradle_wood', 'wood_natural', {
        color: pal.cradle, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });

    const matTribalDecal = makeCanvasDecal('mat_tribal_pyrography', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#2B180D';
        ctx.fillStyle = '#2B180D';
        ctx.lineWidth = Math.max(4, h * 0.05);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const padX = w * 0.06;
        const midY = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(padX, h * 0.20);
        ctx.lineTo(w - padX, h * 0.20);
        ctx.moveTo(padX, h * 0.80);
        ctx.lineTo(w - padX, h * 0.80);
        ctx.stroke();
        const steps = 8;
        const stepW = (w - padX * 2) / steps;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
            const x = padX + i * stepW;
            const y = i % 2 === 0 ? h * 0.28 : h * 0.72;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        for (let i = 0; i < steps; i++) {
            const cx = padX + (i + 0.5) * stepW;
            ctx.beginPath();
            ctx.arc(cx, midY, h * 0.075, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.84, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.reedStyle] || PALETTES.sunbaked_bamboo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_reed_body) matByName.mat_reed_body.color.set(p.reed);
        if (matByName.mat_reed_dark) matByName.mat_reed_dark.color.set(p.dark);
        if (matByName.mat_sinew_wrap) matByName.mat_sinew_wrap.color.set(p.sinew);
        if (matByName.mat_carved_bone) matByName.mat_carved_bone.color.set(p.bone);
        if (matByName.mat_tribal_brass) matByName.mat_tribal_brass.color.set(p.brass);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.feather);
        if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.cradle);
        if (matByName.mat_spirit_gem) {
            matByName.mat_spirit_gem.color.set(g);
            setDayEmissive(matByName.mat_spirit_gem, g, 0.30);
            setNightEmissive(matByName.mat_spirit_gem, g, 1.45);
        }
    });

    const evalReedR = (x) => {
        const u = Math.max(0, Math.min(1, (x + L.halfLen) / L.len));
        if (u < 0.10) return L.rMouth + (L.rTube - L.rMouth) * (u / 0.10);
        if (u > 0.80) {
            const t = (u - 0.80) / 0.20;
            return L.rTube + (L.rBell - L.rTube) * (t * t);
        }
        return L.rTube * (1.0 + 0.05 * Math.sin(u * Math.PI * 3.0));
    };

    const reedProfile = [[0, -L.halfLen]];
    const reedSteps = 22;
    for (let i = 0; i <= reedSteps; i++) {
        const u = i / reedSteps;
        const x = -L.halfLen + u * L.len;
        reedProfile.push([evalReedR(x), x]);
    }
    reedProfile.push([L.rBell * 0.72, L.halfLen], [0, L.halfLen]);

    const reedGeo = makeLatheProfile(reedProfile, 20);
    const reedMesh = markNamedPart(makeMesh('flute_reed_body', reedGeo, matReed));
    reedMesh.position.set(0, L.fluteY, 0);
    reedMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(reedMesh);
    reedGeo.dispose();

    const mouthBoreGeo = makeLatheProfile([
        [0, 0], [L.rMouth * 0.56, 0], [L.rMouth * 0.58, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const mouthBore = makeMesh('flute_mouth_bore', mouthBoreGeo, matDark);
    mouthBore.position.set(-L.halfLen - 0.001 * S, L.fluteY, 0);
    mouthBore.rotation.z = -Math.PI * 0.5;
    animGroup.add(mouthBore);
    mouthBoreGeo.dispose();

    const bellBoreGeo = makeLatheProfile([
        [0, 0], [L.rBell * 0.66, 0], [L.rBell * 0.68, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const bellBore = makeMesh('flute_bell_bore', bellBoreGeo, matDark);
    bellBore.position.set(L.halfLen - 0.009 * S, L.fluteY, 0);
    bellBore.rotation.z = -Math.PI * 0.5;
    animGroup.add(bellBore);
    bellBoreGeo.dispose();

    const mouthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rMouth * 0.88, -L.halfLen + 0.004 * S], [L.rMouth * 1.18, -L.halfLen + 0.010 * S],
        [L.rMouth * 1.20, -L.halfLen + 0.036 * S], [L.rTube * 0.94, -L.halfLen + 0.042 * S]
    ], 16));
    const mouthCollar = markNamedPart(makeMesh('flute_mouth_bone_collar', mouthCollarGeo, matBone));
    mouthCollar.position.set(0, L.fluteY, 0);
    mouthCollar.rotation.z = -Math.PI * 0.5;
    animGroup.add(mouthCollar);
    mouthCollarGeo.dispose();

    const bellBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBell * 0.86, L.halfLen - 0.032 * S], [L.rBell * 1.08, L.halfLen - 0.026 * S],
        [L.rBell * 1.12, L.halfLen - 0.004 * S], [L.rBell * 0.88, L.halfLen]
    ], 18));
    const bellBand = markNamedPart(makeMesh('flute_bell_brass_collar', bellBandGeo, matBrass));
    bellBand.position.set(0, L.fluteY, 0);
    bellBand.rotation.z = -Math.PI * 0.5;
    animGroup.add(bellBand);
    bellBandGeo.dispose();

    const nodeXs = [-L.halfLen * 0.34, L.halfLen * 0.08, L.halfLen * 0.54];
    for (let i = 0; i < nodeXs.length; i++) {
        const nx = nodeXs[i];
        const nr = evalReedR(nx);
        const nodeGeo = makeLatheProfile([
            [nr * 0.92, nx - 0.011 * S], [nr * 1.17, nx - 0.003 * S],
            [nr * 1.17, nx + 0.003 * S], [nr * 0.92, nx + 0.011 * S]
        ], 16);
        const nodeMesh = makeMesh(`flute_reed_node_${i + 1}`, nodeGeo, matReed);
        nodeMesh.position.set(0, L.fluteY, 0);
        nodeMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(nodeMesh);
        nodeGeo.dispose();
    }

    const wrapSpans = [
        [-L.halfLen * 0.72, -L.halfLen * 0.58],
        [-L.halfLen * 0.24, -L.halfLen * 0.14],
        [L.halfLen * 0.38, L.halfLen * 0.49]
    ];
    for (let i = 0; i < wrapSpans.length; i++) {
        const [x0, x1] = wrapSpans[i];
        const wrapGeo = wrapRibbonOnSurface((y) => evalReedR(y), x0, x1, {
            turns: 4, samples: 40, thickness: 0.0042 * S, width: 0.0075 * S, embed: 0.0018 * S, profile: 'strap'
        });
        const wrapMesh = markNamedPart(makeMesh(`flute_sinew_wrap_${i + 1}`, wrapGeo, matSinew));
        wrapMesh.position.set(0, L.fluteY, 0);
        wrapMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();
    }

    const labiumX = -L.halfLen * 0.44;
    const labiumR = evalReedR(labiumX);
    const labiumGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.016 * S, 0.002 * S, 2, 2.3);
    const labiumMesh = markNamedPart(makeMesh('flute_fipple_window', labiumGeo, matDark));
    labiumMesh.position.set(
        labiumX,
        L.fluteY + Math.cos(L.holeTiltRad) * (labiumR - 0.002 * S),
        Math.sin(L.holeTiltRad) * (labiumR - 0.002 * S)
    );
    labiumMesh.rotation.x = L.holeTiltRad;
    animGroup.add(labiumMesh);
    labiumGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHole * 0.78, 0], [L.rHole * 1.42, 0], [L.rHole * 1.34, 0.0052 * S], [L.rHole * 0.78, 0.0052 * S]
    ], 12));
    const holePlugGeo = makeLatheProfile([
        [0, 0], [L.rHole * 0.84, 0], [L.rHole * 0.84, 0.0038 * S], [0, 0.0038 * S]
    ], 10);

    for (let i = 0; i < 6; i++) {
        const hx = -L.halfLen * 0.04 + i * (L.halfLen * 0.118);
        const hr = evalReedR(hx);
        const cx = Math.cos(L.holeTiltRad);
        const sx = Math.sin(L.holeTiltRad);

        const bezel = makeMesh(`flute_hole_bezel_${i + 1}`, bezelGeo, i % 2 === 0 ? matBrass : matBone);
        bezel.position.set(hx, L.fluteY + cx * (hr - 0.0025 * S), sx * (hr - 0.0025 * S));
        bezel.rotation.x = L.holeTiltRad;
        animGroup.add(bezel);

        const plug = makeMesh(`flute_hole_cavity_${i + 1}`, holePlugGeo, matDark);
        plug.position.set(hx, L.fluteY + cx * (hr - 0.0022 * S), sx * (hr - 0.0022 * S));
        plug.rotation.x = L.holeTiltRad;
        animGroup.add(plug);
    }
    bezelGeo.dispose();
    holePlugGeo.dispose();

    mountSurfaceDecal('flute_pyro_decal_front', reedMesh, matTribalDecal, [L.len * 0.34, L.rTube * 0.88], {
        face: '+z', surfaceOffset: 0.0042 * S, offsetUV: [L.len * 0.10, 0], conformToSurface: 'auto'
    });
    mountSurfaceDecal('flute_pyro_decal_back', reedMesh, matTribalDecal, [L.len * 0.34, L.rTube * 0.88], {
        face: '-z', surfaceOffset: 0.0042 * S, offsetUV: [-L.len * 0.08, 0], conformToSurface: 'auto'
    });

    if (hasSpiritTotem) {
        const totemR = evalReedR(L.totemX);
        const birdPts = [
            [-0.026 * S, 0], [0.026 * S, 0], [0.032 * S, 0.012 * S],
            [0.018 * S, 0.024 * S], [0.006 * S, 0.030 * S], [-0.014 * S, 0.026 * S],
            [-0.032 * S, 0.016 * S]
        ];
        const totemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(birdPts, 0.024 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
        const totemMesh = markNamedPart(makeMesh('flute_totem_bird_block', totemGeo, matBone));
        totemMesh.position.set(L.totemX, L.fluteY + totemR - 0.003 * S, 0);
        animGroup.add(totemMesh);
        totemGeo.dispose();

        const crestGeo = makeSmoothBlob(0.0085 * S, { scaleX: 1.4, scaleY: 0.9, scaleZ: 0.8, amp: 0.08, seed: 11 });
        const crestMesh = makeMesh('flute_totem_crest', crestGeo, matBrass);
        crestMesh.position.set(L.totemX + 0.012 * S, L.fluteY + totemR + 0.024 * S, 0);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const eyeGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
        for (const [si, sgn] of [-1, 1].entries()) {
            const eye = makeMesh(`flute_totem_eye_${si + 1}`, eyeGeo, matGem, false);
            eye.position.set(L.totemX + 0.015 * S, L.fluteY + totemR + 0.016 * S, sgn * 0.012 * S);
            animGroup.add(eye);
        }
        eyeGeo.dispose();

        const charmR = evalReedR(L.charmX);
        const corePos = hasCarvedCradle
            ? [L.charmX, L.fluteY - charmR - 0.022 * S, 0.012 * S]
            : [L.charmX, Math.max(0.020 * S, L.fluteY - 0.002 * S), charmR + 0.018 * S];

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, corePos, {
            role: 'energy_core', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-180, 180], z: [-20, 20] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.9 }
        });

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
        const gemMesh = markNamedPart(makeMesh('flute_spirit_bead', gemGeo, matGem));
        gemMesh.scale.set(0.85, 1.25, 0.85);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const gemCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.rGem * 0.82], [L.rGem * 0.68, L.rGem * 0.82],
            [L.rGem * 0.52, L.rGem * 1.24], [0, L.rGem * 1.28]
        ], 12));
        corePivot.add(makeMesh('flute_spirit_bead_cap', gemCapGeo, matBrass));
        gemCapGeo.dispose();

        const cordStart = hasCarvedCradle
            ? [L.charmX, L.fluteY - charmR + 0.004 * S, 0.004 * S]
            : [L.charmX, L.fluteY - 0.002 * S, charmR - 0.003 * S];
        const cordBridgeGeo = makeTaperedTube([cordStart, corePos], 0.0032 * S, 6, 6, { profile: 'round' });
        animGroup.add(makeMesh('flute_charm_cord', cordBridgeGeo, matSinew));
        cordBridgeGeo.dispose();

        const tasselAnchor = hasCarvedCradle
            ? [L.charmX + 0.018 * S, L.fluteY - charmR + 0.002 * S, 0.008 * S]
            : [L.charmX + 0.018 * S, L.fluteY - 0.004 * S, charmR - 0.002 * S];

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, tasselAnchor, {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 30], y: [-25, 25], z: [-25, 25] }
        });

        const tasselPts = hasCarvedCradle
            ? [[0, 0, 0], [0.006 * S, -0.028 * S, 0.010 * S], [0.014 * S, -0.056 * S, 0.018 * S], [0.018 * S, -0.082 * S, 0.022 * S]]
            : [[0, 0, 0], [0.016 * S, -0.008 * S, 0.026 * S], [0.036 * S, -0.014 * S, 0.054 * S], [0.054 * S, -0.016 * S, 0.078 * S]];

        const tasselRig = makeSkinnedTube('flute_tassel_cord', tasselPts, [0.0040 * S, 0.0035 * S, 0.0032 * S, 0.0028 * S], matSinew, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 1.35
        });

        const fGeo1 = makeFeatherGeo(0.068 * S, 0.020 * S, 0.004 * S, { droop: 0.008 * S, side: 'l', style: 'avian_organic' });
        const fGeo2 = makeFeatherGeo(0.056 * S, 0.017 * S, 0.0036 * S, { droop: 0.006 * S, side: 'r', style: 'avian_organic' });

        const featherA = markNamedPart(makeMesh('flute_tassel_feather_l', fGeo1, matFeather));
        featherA.position.set(...tasselRig.tipLocalPos);
        featherA.rotation.set(hasCarvedCradle ? 1.15 : 0.08, 0.25, -0.18);
        tasselRig.tipBone.add(featherA);

        const featherB = makeMesh('flute_tassel_feather_r', fGeo2, matFeatherTip);
        featherB.position.set(...tasselRig.tipLocalPos);
        featherB.rotation.set(hasCarvedCradle ? 1.05 : 0.05, -0.32, 0.22);
        tasselRig.tipBone.add(featherB);

        fGeo1.dispose();
        fGeo2.dispose();
    }

    if (hasCarvedCradle) {
        const baseW = L.cradleSpanX * 2 + 0.095 * S;
        const baseD = 0.092 * S;
        const baseGeo = makeRoundedBox(baseW, L.cradleBaseH, baseD, 0.007 * S, 2, 2.35);
        const baseMesh = markNamedPart(makeMesh('flute_cradle_base', baseGeo, matCradle));
        baseMesh.position.set(0, L.cradleBaseH * 0.5, 0);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const forkH = L.fluteY - L.cradleBaseH * 0.65;
        const forkPts = [
            [-0.024 * S, 0], [0.024 * S, 0], [0.032 * S, forkH + 0.008 * S],
            [0.018 * S, forkH + 0.012 * S], [0.012 * S, forkH - 0.012 * S],
            [-0.012 * S, forkH - 0.012 * S], [-0.018 * S, forkH + 0.012 * S],
            [-0.032 * S, forkH + 0.008 * S]
        ];
        const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.024 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

        for (const [fi, sgn] of [-1, 1].entries()) {
            const fx = sgn * L.cradleSpanX;
            const fork = markNamedPart(makeMesh(`flute_cradle_fork_${fi === 0 ? 'l' : 'r'}`, forkGeo, matCradle));
            fork.position.set(fx, L.cradleBaseH * 0.65, 0);
            fork.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(fork);

            for (const [ri, zs] of [-1, 1].entries()) {
                const riv = makeMesh(`flute_cradle_rivet_${fi * 2 + ri + 1}`, rivetGeo, matBrass);
                riv.position.set(fx, L.cradleBaseH * 0.55, zs * (baseD * 0.44));
                animGroup.add(riv);
            }
        }
        forkGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.fluteY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tribal_flute_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}