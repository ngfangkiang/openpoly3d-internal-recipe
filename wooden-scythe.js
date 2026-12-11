// Asset: wooden_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'wooden_scythe',
    name: 'Harvest Wooden Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'harvest_tool', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'wooden', 'harvest', 'farm', 'druid', 'polearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.86, step: 0.06 },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.80, step: 0.08 },
        hasBackHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Wooden Scythe', values: { rarity: 'common', accentColor: '', bladeLength: 0.68, shaftLength: 1.56, hasBackHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Sickle-Scythe', values: { rarity: 'common', accentColor: '', bladeLength: 0.52, shaftLength: 1.32, hasBackHook: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Reaper Scythe', values: { rarity: 'epic', accentColor: '', bladeLength: 0.86, shaftLength: 1.80, hasBackHook: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Elder Scythe', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.74, shaftLength: 1.62, hasBackHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironwood Druid Scythe', values: { rarity: 'rare', accentColor: '#7CE850', bladeLength: 0.62, shaftLength: 1.48, hasBackHook: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rustic_wood_pitchfork', 'ironwood_harvest_sickle', 'straw_farmer_hat', 'woven_harvest_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.52, 0.86, 0.68);
    const shaftLength = clamp(options.shaftLength, 1.32, 1.80, 1.56);
    const hasBackHook = options.hasBackHook !== undefined ? Boolean(options.hasBackHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, shaftLength, hasBackHook, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#9C6B3F', woodDark: '#6E4726', blade: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        rare: { wood: '#7D512D', woodDark: '#523218', blade: '#8FA396', iron: '#353E3A', brass: '#C8963E', grip: '#4A311E', cloth: '#3B8C5A', glow: '#7CE850' },
        epic: { wood: '#B88D5E', woodDark: '#7C5A36', blade: '#DCE4EC', iron: '#2F3642', brass: '#E2B45A', grip: '#452E24', cloth: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalShaft = shaftLength * S;
    const L = strictLayout({
        S,
        shaftLen: totalShaft,
        lowerLen: totalShaft * 0.28,
        upperLen: totalShaft * 0.72,
        headY: totalShaft * 0.72 - 0.045 * S,
        nibY: totalShaft * 0.72 * 0.42,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaftBase: 0.024 * S,
        rShaftTop: 0.032 * S,
        rNib: 0.019 * S,
        collarThickX: 0.088 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.032 * S,
        hasBackHook
    });

    const matWood = makeMat('mat_scythe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_scythe_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'bark'
    });
    const matBlade = makeMat('mat_scythe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_scythe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_scythe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scythe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.wood);
        if (matByName.mat_scythe_wood_dark) matByName.mat_scythe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_scythe_blade) matByName.mat_scythe_blade.color.set(p.blade);
        if (matByName.mat_scythe_iron) matByName.mat_scythe_iron.color.set(p.iron);
        if (matByName.mat_scythe_brass) matByName.mat_scythe_brass.color.set(p.brass);
        if (matByName.mat_scythe_grip) matByName.mat_scythe_grip.color.set(p.grip);
        if (matByName.mat_scythe_cloth) matByName.mat_scythe_cloth.color.set(p.cloth);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.28);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.45);
        }
    });

    // 1. Sculpted S-curved wooden snath passing cleanly through grip-center [0, 0, 0]
    const snathPoints = [
        [0, -L.lowerLen, -0.024 * S],
        [0, -L.gripLen * 0.56, -0.003 * S],
        [0, 0, 0],
        [0, L.gripLen * 0.56, 0.003 * S],
        [0, L.nibY, -0.036 * S],
        [0, L.upperLen * 0.76, -0.014 * S],
        [0, L.upperLen, 0.018 * S]
    ];
    const snathRadii = [
        L.rShaftBase, L.rGrip * 1.02, L.rGrip, L.rGrip * 1.04,
        L.rGrip * 1.14, L.rShaftTop * 0.94, L.rShaftTop
    ];
    const snathGeo = makeTaperedTube(snathPoints, snathRadii, 28, 12, { capEnds: true });
    const snathMesh = markNamedPart(makeMesh('weapon_snath', snathGeo, matWood));
    animGroup.add(snathMesh);
    snathGeo.dispose();

    // 2. Ergonomic grip core, spiral leather wrap, and brass ferrules locked at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.50], [L.rGrip * 1.06, -L.gripLen * 0.48],
        [L.rGrip * 1.14, -L.gripLen * 0.22], [L.rGrip * 1.18, 0],
        [L.rGrip * 1.14, L.gripLen * 0.22], [L.rGrip * 1.06, L.gripLen * 0.48],
        [0, L.gripLen * 0.50]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('weapon_grip_core', gripCoreGeo, matWoodDark)));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.16, -L.gripLen * 0.45, L.gripLen * 0.45, {
        turns: 6.5, samples: 72, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('weapon_grip_wrap', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.32, -0.015 * S], [L.rGrip * 1.42, 0],
        [L.rGrip * 1.32, 0.015 * S], [0, 0.016 * S]
    ], 14);
    for (const [tag, yPos] of [['top', L.gripLen * 0.52], ['bot', -L.gripLen * 0.52]]) {
        const fer = makeMesh(`weapon_grip_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(0, yPos, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // 3. Turned wooden pommel cap and forged iron butt shoe
    const pommelCollarGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rShaftBase * 1.24, -0.038 * S], [L.rShaftBase * 1.34, 0],
        [L.rShaftBase * 1.22, 0.038 * S], [0, 0.042 * S]
    ], 14);
    const pommelCollar = markNamedPart(makeMesh('weapon_pommel_collar', pommelCollarGeo, matIron));
    pommelCollar.position.set(0, -L.lowerLen + 0.024 * S, -0.022 * S);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelCapGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rShaftBase * 0.92, -0.048 * S], [L.rShaftBase * 1.46, -0.018 * S],
        [L.rShaftBase * 1.24, 0.016 * S], [0, 0.020 * S]
    ], 14);
    const pommelCap = markNamedPart(makeMesh('weapon_pommel_cap', pommelCapGeo, matWoodDark));
    pommelCap.position.set(0, -L.lowerLen - 0.006 * S, -0.024 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelBeadGeo = makeLatheProfile([
        [0, -0.024 * S], [0.018 * S, -0.014 * S], [0.022 * S, 0], [0.014 * S, 0.012 * S], [0, 0.014 * S]
    ], 12);
    const pommelBead = makeMesh('weapon_pommel_bead', pommelBeadGeo, matBrass);
    pommelBead.position.set(0, -L.lowerLen - 0.060 * S, -0.024 * S);
    animGroup.add(pommelBead);
    pommelBeadGeo.dispose();

    // 4. Traditional projecting wooden nib handle (offhand grip)
    const nibBandGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rGrip * 1.38, -0.025 * S], [L.rGrip * 1.46, 0],
        [L.rGrip * 1.38, 0.025 * S], [0, 0.028 * S]
    ], 14);
    const nibBand = markNamedPart(makeMesh('weapon_nib_band', nibBandGeo, matIron));
    nibBand.position.set(0, L.nibY, -0.036 * S);
    animGroup.add(nibBand);
    nibBandGeo.dispose();

    const nibPegGeo = makeLatheProfile([
        [0, 0], [L.rNib * 0.92, 0.008 * S], [L.rNib * 1.08, 0.055 * S],
        [L.rNib * 1.22, 0.125 * S], [L.rNib * 0.86, 0.148 * S], [0, 0.152 * S]
    ], 12);
    const nibPeg = markNamedPart(makeMesh('weapon_nib_peg', nibPegGeo, matWood));
    nibPeg.position.set(0.004 * S, L.nibY, -0.024 * S);
    nibPeg.rotation.set(Math.PI * 0.44, 0, -0.18);
    animGroup.add(nibPeg);
    nibPegGeo.dispose();

    const nibWrapGeo = makeLatheProfile([
        [0, 0.032 * S], [L.rNib * 1.18, 0.036 * S], [L.rNib * 1.24, 0.072 * S],
        [L.rNib * 1.18, 0.106 * S], [0, 0.110 * S]
    ], 12);
    const nibWrap = makeMesh('weapon_nib_wrap', nibWrapGeo, matGrip);
    nibWrap.position.copy(nibPeg.position);
    nibWrap.rotation.copy(nibPeg.rotation);
    animGroup.add(nibWrap);
    nibWrapGeo.dispose();

    const nibCapGeo = makeLatheProfile([
        [0, 0.136 * S], [L.rNib * 1.06, 0.142 * S], [L.rNib * 0.72, 0.160 * S], [0, 0.164 * S]
    ], 12);
    const nibCap = makeMesh('weapon_nib_cap', nibCapGeo, matBrass);
    nibCap.position.copy(nibPeg.position);
    nibCap.rotation.copy(nibPeg.rotation);
    animGroup.add(nibCap);
    nibCapGeo.dispose();

    // 5. Forged iron blade-mount collar, recessed tang boss, wooden crown finial & rivets
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.055 * S, -0.078 * S], [0.068 * S, -0.072 * S], [0.115 * S, -0.036 * S],
        [0.115 * S, 0.068 * S], [0.052 * S, 0.095 * S], [-0.055 * S, 0.085 * S],
        [-0.072 * S, 0.010 * S]
    ], L.collarThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const headCollar = markNamedPart(makeMesh('weapon_head_collar', collarGeo, matIron));
    headCollar.position.set(0, L.headY, 0.018 * S);
    animGroup.add(headCollar);
    collarGeo.dispose();

    const tangPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX + 0.016 * S, 0.108 * S, 0.112 * S, 0.014 * S, 2, 2.45));
    const tangPlate = markNamedPart(makeMesh('weapon_tang_plate', tangPlateGeo, matWoodDark));
    tangPlate.position.set(0, L.headY + 0.008 * S, 0.032 * S);
    animGroup.add(tangPlate);
    tangPlateGeo.dispose();

    const topFinialGeo = makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.18, 0.006 * S], [L.rShaftTop * 1.38, 0.036 * S],
        [L.rShaftTop * 1.08, 0.088 * S], [L.rShaftTop * 0.52, 0.118 * S], [0, 0.124 * S]
    ], 14);
    const topFinial = markNamedPart(makeMesh('weapon_top_finial', topFinialGeo, matWood));
    topFinial.position.set(0, L.upperLen + 0.004 * S, 0.018 * S);
    animGroup.add(topFinial);
    topFinialGeo.dispose();

    const finialCapGeo = makeLatheProfile([
        [0, 0.092 * S], [L.rShaftTop * 0.88, 0.100 * S], [L.rShaftTop * 0.56, 0.138 * S], [0, 0.156 * S]
    ], 12);
    const finialCap = makeMesh('weapon_finial_cap', finialCapGeo, matBrass);
    finialCap.position.copy(topFinial.position);
    animGroup.add(finialCap);
    finialCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [rTag, ry, rz] of [['f', 0.038 * S, 0.088 * S], ['b', -0.036 * S, -0.022 * S]]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${rTag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.collarThickX * 0.50), L.headY + ry, 0.018 * S + rz);
            animGroup.add(riv);
        }
    }

    // 6. Harvest emblem decals mounted on both sides of the tang plate
    const crestMat = makeCanvasDecal('mat_scythe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.30 + i * 0.16);
            for (const sgn of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(w * 0.5 + sgn * w * 0.12, cy, w * 0.08, h * 0.04, sgn * 0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('weapon_crest_decal_l', tangPlate, crestMat, [0.072 * S, 0.072 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('weapon_crest_decal_r', tangPlate, crestMat, [0.072 * S, 0.072 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Curved crescent scythe blade + carved wooden dorsal spine brace + clasps + fuller
    const bl = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.02 * S, -0.052 * S],
        [bl * 0.14, -0.026 * S],
        [bl * 0.34, 0.014 * S],
        [bl * 0.58, 0.018 * S],
        [bl * 0.80, -0.030 * S],
        [bl * 1.00, -0.135 * S],
        [bl * 0.86, 0.058 * S],
        [bl * 0.64, 0.140 * S],
        [bl * 0.38, 0.164 * S],
        [bl * 0.14, 0.136 * S],
        [-0.02 * S, 0.072 * S]
    ], L.bladeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('weapon_scythe_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY, 0.018 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [0, L.headY + 0.074 * S, 0.018 * S],
        [0, L.headY + 0.134 * S, 0.018 * S + bl * 0.15],
        [0, L.headY + 0.162 * S, 0.018 * S + bl * 0.38],
        [0, L.headY + 0.138 * S, 0.018 * S + bl * 0.63],
        [0, L.headY + 0.095 * S, 0.018 * S + bl * 0.77]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.024 * S, 0.025 * S, 0.022 * S, 0.018 * S, 0.011 * S], 18, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matWoodDark)));
    spineGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.024 * S, 0.044 * S, 0.036 * S, 0.007 * S, 2, 2.4));
    for (const [idx, cy, cz, rx] of [
        [1, 0.130 * S, bl * 0.16, -0.34],
        [2, 0.158 * S, bl * 0.39, 0.04],
        [3, 0.134 * S, bl * 0.62, 0.38]
    ]) {
        const clasp = makeMesh(`weapon_spine_clasp_${idx}`, claspGeo, matBrass);
        clasp.position.set(0, L.headY + cy, 0.018 * S + cz);
        clasp.rotation.x = rx;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [
            [sx * (L.bladeThickX * 0.50 + 0.002 * S), L.headY + 0.032 * S, 0.018 * S + bl * 0.14],
            [sx * (L.bladeThickX * 0.50 + 0.002 * S), L.headY + 0.084 * S, 0.018 * S + bl * 0.38],
            [sx * (L.bladeThickX * 0.50 + 0.002 * S), L.headY + 0.072 * S, 0.018 * S + bl * 0.62],
            [sx * (L.bladeThickX * 0.50 + 0.002 * S), L.headY + 0.018 * S, 0.018 * S + bl * 0.80]
        ];
        const fullerGeo = makeTaperedTube(fullerPts, [0.008 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 6, { capEnds: true });
        animGroup.add(makeMesh(`weapon_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matIron));
        fullerGeo.dispose();
    }

    // 8. Optional rear counterweight brush-hook (structure knob)
    if (L.hasBackHook) {
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.01 * S, -0.022 * S],
            [-0.095 * S, -0.014 * S],
            [-0.185 * S, -0.068 * S],
            [-0.155 * S, 0.024 * S],
            [-0.075 * S, 0.056 * S],
            [0.01 * S, 0.044 * S]
        ], L.bladeThickX * 0.92, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const backHook = markNamedPart(makeMesh('weapon_back_hook', hookGeo, matIron));
        backHook.position.set(0, L.headY + 0.012 * S, -0.018 * S);
        animGroup.add(backHook);
        hookGeo.dispose();

        const hookStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.72, 0.074 * S, 0.042 * S, 0.009 * S, 2, 2.4));
        const hookStrap = makeMesh('weapon_hook_collar', hookStrapGeo, matBrass);
        hookStrap.position.set(0, L.headY + 0.014 * S, -0.036 * S);
        animGroup.add(hookStrap);
        hookStrapGeo.dispose();

        for (const sx of [-1, 1]) {
            const hRiv = makeMesh(`hook_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            hRiv.position.set(sx * (L.collarThickX * 0.38), L.headY + 0.016 * S, -0.042 * S);
            animGroup.add(hRiv);
        }
    }
    rivetGeo.dispose();

    // 9. Energy core gem (core_pivot) and skinned harvest cloth tassel
    const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16);
    const bezel = makeMesh('weapon_core_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.headY + 0.016 * S, 0.128 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.016 * S, 0.132 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('weapon_tassel_ring', ringGeo, matBrass);
    tasselRing.position.set(0, L.headY - 0.078 * S, 0.056 * S);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.headY - 0.088 * S, 0.056 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0],
        [0.010 * S, -0.068 * S, 0.012 * S],
        [0.018 * S, -0.142 * S, 0.022 * S]
    ], [0.015 * S, 0.024 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 10. Sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0.018 * S, L.nibY + 0.018 * S, 0.048 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.135 * S, 0.018 * S + bl], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(snathMesh, { name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(bladeMesh, { name: 'col_scythe_blade', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}