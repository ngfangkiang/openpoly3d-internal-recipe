// Asset: loot_magnetic_screwdriver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | AlignMode: locked
// Description: A chunky, sci-fi styled magnetic screwdriver with a rotating magnetic core.

export const meta = {
    id: 'loot_magnetic_screwdriver',
    name: 'Chunky Magnetic Screwdriver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'usable_tool', 'magnetic_manipulation'],
    sceneTags: ['tool', 'screwdriver', 'scifi', 'magnetic', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        handleGripStyle: { type: 'select', group: 'style', default: 'ribbed', options: ['ribbed', 'knurled', 'smooth_vinyl'] },
        hasStatusLight: { type: 'boolean', group: 'structure', default: true },
        magneticActive: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heavy Duty Driver', values: { rarity: 'rare', accentColor: '', shaftLength: 0.24, handleGripStyle: 'ribbed', hasStatusLight: true, magneticActive: false, scale: 1.0 } },
        compact_min: { label: 'Precision Stubby', values: { rarity: 'rare', accentColor: '', shaftLength: 0.16, handleGripStyle: 'smooth_vinyl', hasStatusLight: false, magneticActive: false, scale: 0.85 } },
        grand_max: { label: 'Industrial Magnetic Driver', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.32, handleGripStyle: 'knurled', hasStatusLight: true, magneticActive: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Driver', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.28, handleGripStyle: 'knurled', hasStatusLight: true, magneticActive: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arcane Tech Calibrator', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.20, handleGripStyle: 'ribbed', hasStatusLight: false, magneticActive: false, scale: 1.0 } }
    },
    relatedAssets: ['loot_multitool_pliers', 'loot_welding_torch', 'scifi_workshop_bench', 'chunky_fusion_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.16, 0.32, 0.24);
    const handleGripStyle = pick(options.handleGripStyle, ['ribbed', 'knurled', 'smooth_vinyl'], 'ribbed');
    const hasStatusLight = options.hasStatusLight !== undefined ? Boolean(options.hasStatusLight) : true;
    const magneticActive = Boolean(options.magneticActive);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, handleGripStyle, hasStatusLight, magneticActive, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { metal: '#B8C4D0', casing: '#2E333B', grip: '#E2C285', light: '#56A846', magnet: '#2F6FD6', glow: '#00E5FF' },
        epic: { metal: '#DCE4EC', casing: '#3A414A', grip: '#C93B4B', light: '#FF9E2C', magnet: '#A371F7', glow: '#A371F7' },
        legendary: { metal: '#FFEAA7', casing: '#2C313A', grip: '#D4A24C', light: '#FF3B6B', magnet: '#F2A93B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.18 * S, gripR: 0.038 * S,
        collarW: 0.052 * S, collarH: 0.032 * S,
        shaftLen: shaftLength * S, shaftR: 0.012 * S,
        magnetR: 0.022 * S, magnetH: 0.045 * S,
        bitW: 0.024 * S, bitH: 0.035 * S, bitThick: 0.008 * S
    });

    const matMetal = makeMat('mat_tool_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matCasing = makeMat('mat_tool_casing', 'primary_surface', { color: pal.casing, roughness: 0.45, metalness: 0.10 });
    const matGrip = makeMat('mat_tool_grip', 'secondary_trim', { color: pal.grip, roughness: 0.68, metalness: 0.05, microKind: handleGripStyle === 'knurled' ? 'knurled_grip' : 'rubber' });
    const matLight = makeMat('mat_tool_light', 'emissive_core', {
        color: pal.light, roughness: 0.15, metalness: 0.10,
        emissive: pal.light, emissiveIntensity: magneticActive ? 1.5 : 0.4,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.4, nightEmissive: pal.light, nightEmissiveIntensity: 1.5
    });
    const matMagnet = makeMat('mat_tool_magnet', 'metal_hardware', { color: pal.magnet, roughness: 0.30, metalness: 0.55 });
    const matGlow = makeMat('mat_tool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: magneticActive ? 1.8 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tool_metal) matByName.mat_tool_metal.color.set(p.metal);
        if (matByName.mat_tool_casing) matByName.mat_tool_casing.color.set(p.casing);
        if (matByName.mat_tool_tassel) matByName.mat_tool_tassel.color.set(p.grip);
        if (matByName.mat_tool_glow) {
            matByName.mat_tool_glow.color.set(g);
            setDayEmissive(matByName.mat_tool_glow, g, applied.magneticActive ? 0.6 : 0.2);
            setNightEmissive(matByName.mat_tool_glow, g, applied.magneticActive ? 1.8 : 0.5);
        }
    });

    // 1. Handle & Grip Structure (Bottom at -GripLen, centered on Y axis)
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: handleGripStyle === 'ribbed' ? 'leather_spiral' : 'flat_wrap'
    });
    // Shift the grip assembly down so the grip center sits close to [0,0,0]
    gripRes.group.position.set(0, -L.gripLen * 0.5, 0);
    animGroup.add(markNamedPart(gripRes.group));

    const handleTopY = L.gripLen * 0.5;

    // 2. Heavy Collar Transition (Chunky visual step)
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.008 * S, 2, 2.5));
    const collar = markNamedPart(makeMesh('tool_collar', collarGeo, matCasing));
    collar.position.set(0, handleTopY + L.collarH * 0.5, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // 3. Status Light Ring (Decal-styled emission point on collar)
    if (hasStatusLight) {
        const lightGeo = new THREE.CylinderGeometry(L.collarW * 0.4, L.collarW * 0.42, 0.008 * S, 12);
        const statusLight = makeMesh('tool_status_light', lightGeo, matLight);
        statusLight.position.set(0, handleTopY + L.collarH - 0.004 * S, 0);
        animGroup.add(statusLight);
        lightGeo.dispose();
    }

    // 4. Steel Shaft
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2, L.shaftLen, L.shaftR * 2, L.shaftR * 0.3, 2, 2.3));
    const shaft = markNamedPart(makeMesh('tool_shaft', shaftGeo, matMetal));
    shaft.position.set(0, handleTopY + L.collarH + L.shaftLen * 0.5, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const shaftTopY = handleTopY + L.collarH + L.shaftLen;

    // 5. Magnetic Core Chamber (Encapsulating a rotating magnetic cell)
    const coreChamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.magnetR * 2.3, L.magnetH * 1.1, L.magnetR * 2.3, 0.006 * S, 2, 2.5));
    const coreChamber = markNamedPart(makeMesh('tool_core_chamber', coreChamberGeo, matCasing));
    coreChamber.position.set(0, shaftTopY + L.magnetH * 0.55, 0);
    animGroup.add(coreChamber);
    coreChamberGeo.dispose();

    // Inside the chamber sits the active Core Pivot representing the magnetic generator
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, shaftTopY + L.magnetH * 0.55, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: magneticActive ? 120 : 15, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: magneticActive ? 3.0 : 0.5 }
    }));

    const magnetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.magnetR, L.magnetR, L.magnetH, 8, 1)));
    const magnetMesh = makeMesh('tool_magnetic_coil', magnetGeo, matMagnet);
    corePivot.add(magnetMesh);
    magnetGeo.dispose();

    // Pulsing core gem acting as the high-intensity magnetic driver inside the coil
    const magnetCoreGeo = new THREE.OctahedronGeometry(L.magnetR * 0.7, 0);
    const magnetCore = makeMesh('tool_magnetic_core', magnetCoreGeo, matGlow);
    corePivot.add(magnetCore);
    magnetCoreGeo.dispose();

    // 6. Hard-Surface Screwdriver Bit Terminal (Faceted, Flathead style)
    const bitStartY = shaftTopY + L.magnetH * 1.1;
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bitW * 0.5, 0],
        [-L.bitW * 0.45, L.bitH * 0.5],
        [-L.bitW * 0.25, L.bitH],
        [L.bitW * 0.25, L.bitH],
        [L.bitW * 0.45, L.bitH * 0.5],
        [L.bitW * 0.5, 0]
    ], L.bitThick, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));

    const bitMesh = markNamedPart(makeMesh('tool_driver_bit', bitGeo, matMetal));
    bitMesh.position.set(0, bitStartY, 0);
    animGroup.add(bitMesh);
    bitGeo.dispose();

    // Decal interface labels on the handle casing
    const warningDecalMat = makeCanvasDecal('mat_tool_warning_lbl', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.casing;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAG ON', w * 0.5, h * 0.5, w * 0.8);
    }, { width: 256, height: 256, roughness: 0.5, metalness: 0.1 });
    mountSurfaceDecal('tool_warning_lbl', collar, warningDecalMat, [0.035 * S, 0.035 * S], { face: '+z', surfaceOffset: 0.002 * S, parent: animGroup });

    // Sockets for attachment, utility trails, and main handheld grip anchors
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bitStartY + L.bitH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tool_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}