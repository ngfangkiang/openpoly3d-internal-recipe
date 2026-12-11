// Asset: modern_art_monolith | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural split cantilevered monolith with central kinetic prism aperture, optional gallery pedestal & orbital halos.
export const meta = {
    id: 'modern_art_monolith',
    name: 'Modern Art Monolith',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'art_sculpture'],
    sceneTags: ['abstract', 'sculpture', 'monolith', 'modern_art', 'gallery', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'alabaster_chrome', 'terracotta_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        orbitRings: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Brass Monolith', values: { colorway: 'obsidian_brass', accentColor: '', extrudeDepth: 0.24, orbitRings: 1, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Alabaster Floor Totem', values: { colorway: 'alabaster_chrome', accentColor: '', extrudeDepth: 0.18, orbitRings: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Dual-Halo Monolith', values: { colorway: 'obsidian_brass', accentColor: '', extrudeDepth: 0.34, orbitRings: 2, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Gallery Beacon', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', extrudeDepth: 0.26, orbitRings: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Terracotta Cantilever', values: { colorway: 'terracotta_bronze', accentColor: '#FF9E2C', extrudeDepth: 0.30, orbitRings: 1, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['kinetic_mobius_sculpture', 'brutalist_arch_totem', 'floating_prism_pedestal', 'minimalist_wave_relief'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'alabaster_chrome', 'terracotta_bronze'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.34, 0.24);
    const orbitRings = clampInt(options.orbitRings, 0, 2, 1);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitRings, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_brass: { stone: '#2D323C', trim: '#1F232B', metal: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', label: 'MONOLITH 01' },
        alabaster_chrome: { stone: '#ECE8E1', trim: '#39404A', metal: '#B8C4D0', glass: '#AEE4FA', glow: '#00E5FF', label: 'ALABASTER 02' },
        terracotta_bronze: { stone: '#B8664B', trim: '#3B2C27', metal: '#C68B53', glass: '#F4C99E', glow: '#FF9E2C', label: 'SOLSTICE 03' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.3, 2.65, 2.55);

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH: hasPedestal ? 0.17 * S : 0.055 * S,
        plinthD: 0.58 * S,
        monoW: 0.56 * S,
        monoD: extrudeDepth * S,
        lowerH: 0.42 * S,
        voidH: 0.28 * S,
        upperH: 0.38 * S,
        upperShiftX: 0.055 * S,
        finW: 0.095 * S,
        rCore: 0.088 * S,
        rRing1: 0.37 * S,
        rRing2: 0.44 * S
    });

    const matStone = makeMat('mat_mono_stone', 'primary_surface', {
        color: pal.stone, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_mono_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_mono_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mono_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mono_stone) matByName.mat_mono_stone.color.set(p.stone);
        if (matByName.mat_mono_trim) matByName.mat_mono_trim.color.set(p.trim);
        if (matByName.mat_mono_metal) matByName.mat_mono_metal.color.set(p.metal);
        if (matByName.mat_mono_glass) matByName.mat_mono_glass.color.set(p.glass);
        if (matByName.mat_mono_glow) {
            matByName.mat_mono_glow.color.set(g);
            setDayEmissive(matByName.mat_mono_glow, g, 0.30);
            setNightEmissive(matByName.mat_mono_glow, g, 1.55);
        }
    });

    const matPlaque = makeCanvasDecal('mat_mono_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F4F1EA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, 38, h * 0.38, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(38, h * 0.66, w * 0.38, 12);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(38 + w * 0.42, h * 0.66, w * 0.14, 12);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    let baseTopY = L.plinthH;
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('monolith_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, smooth), matTrim));
        plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
        animGroup.add(plinth);
        baseTopY = L.plinthH + 0.020 * S;

        const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`monolith_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.016 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthCollar = markNamedPart(makeMesh('monolith_plinth_collar', makeRoundedBox(L.monoW + 0.08 * S, 0.036 * S, L.monoD + 0.08 * S, 0.010 * S, 2, smooth), matMetal));
        plinthCollar.position.set(0, baseTopY + 0.010 * S, 0);
        animGroup.add(plinthCollar);
        baseTopY += 0.024 * S;

        const plaqueBezel = markNamedPart(makeMesh('monolith_plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, smooth), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('monolith_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    } else {
        const floorShoe = markNamedPart(makeMesh('monolith_floor_shoe', makeRoundedBox(L.monoW + 0.10 * S, L.plinthH, L.monoD + 0.10 * S, 0.014 * S, 2, smooth), matTrim));
        floorShoe.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(floorShoe);
    }

    const lowerCenterY = baseTopY + L.lowerH * 0.5 - 0.012 * S;
    const lowerSlab = markNamedPart(makeMesh('monolith_lower_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.monoW, L.lowerH, L.monoD, 0.030 * S, 3, smooth, 0.94)), matStone));
    lowerSlab.position.set(0, lowerCenterY, 0);
    animGroup.add(lowerSlab);

    if (!hasPedestal) {
        mountSurfaceDecal('monolith_plaque_face', lowerSlab, matPlaque, [0.24 * S, 0.064 * S], {
            face: '+z', offsetUV: [0, -0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    const voidCenterY = baseTopY + L.lowerH - 0.012 * S + L.voidH * 0.5;
    const upperCenterY = voidCenterY + L.voidH * 0.5 + L.upperH * 0.5 - 0.010 * S;
    const upperSlab = markNamedPart(makeMesh('monolith_upper_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.monoW * 0.88, L.upperH, L.monoD * 0.94, 0.032 * S, 3, smooth, 0.86)), matStone));
    upperSlab.position.set(L.upperShiftX, upperCenterY, 0);
    animGroup.add(upperSlab);

    const totalMonoH = L.lowerH + L.voidH + L.upperH;
    const finL = markNamedPart(makeMesh('monolith_side_fin_l', bakeConvexEdgeHighlight(makeRoundedBox(L.finW, totalMonoH * 0.92, L.monoD * 0.80, 0.018 * S, 2, smooth, 0.88)), matStone));
    finL.position.set(L.monoW * 0.5 - L.finW * 0.28, baseTopY + totalMonoH * 0.45, -0.008 * S);
    const finR = markNamedPart(makeMesh('monolith_side_fin_r', bakeConvexEdgeHighlight(makeRoundedBox(L.finW * 0.92, L.lowerH + L.voidH * 0.86, L.monoD * 0.78, 0.018 * S, 2, smooth, 0.92)), matStone));
    finR.position.set(-L.monoW * 0.5 + L.finW * 0.25, baseTopY + (L.lowerH + L.voidH * 0.86) * 0.5 - 0.012 * S, 0.008 * S);
    animGroup.add(finL, finR);

    const strutYBot = baseTopY + L.lowerH - 0.035 * S;
    const strutYTop = voidCenterY + L.voidH * 0.5 + 0.025 * S;
    makeStrutBetween('monolith_strut_l', [L.monoW * 0.34, strutYBot, 0], [L.upperShiftX + L.monoW * 0.30, strutYTop, 0], [0.022 * S, 0.018 * S], matMetal, { embed: 0.020 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('monolith_strut_r', [-L.monoW * 0.32, strutYBot, 0], [L.upperShiftX - L.monoW * 0.28, strutYTop, 0], [0.020 * S, 0.016 * S], matMetal, { embed: 0.020 * S, radialSeg: 10, parent: animGroup });

    const frontRecess = markNamedPart(makeMesh('monolith_front_recess', makeRecessedPanel(L.monoW * 0.62, L.lowerH * 0.46, 0.044 * S, 0.028 * S, 0.022 * S, 0.006 * S), matTrim));
    frontRecess.position.set(-0.02 * S, lowerCenterY + (hasPedestal ? 0.01 * S : 0.06 * S), L.monoD * 0.5 + 0.008 * S);
    const upperRecess = makeMesh('monolith_upper_recess', makeRecessedPanel(L.monoW * 0.52, L.upperH * 0.44, 0.040 * S, 0.024 * S, 0.020 * S, 0.006 * S), matTrim);
    upperRecess.position.set(L.upperShiftX - 0.02 * S, upperCenterY + 0.01 * S, L.monoD * 0.47 + 0.008 * S);
    const rearRecess = markNamedPart(makeMesh('monolith_rear_recess', makeRecessedPanel(L.monoW * 0.64, L.lowerH * 0.54, 0.044 * S, 0.030 * S, 0.022 * S, 0.006 * S), matTrim));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, lowerCenterY, -L.monoD * 0.5 - 0.008 * S);
    animGroup.add(frontRecess, upperRecess, rearRecess);

    const rearSpine = markNamedPart(makeMesh('monolith_rear_spine', makeRoundedBox(0.088 * S, totalMonoH * 0.80, 0.036 * S, 0.010 * S, 2, smooth), matMetal));
    rearSpine.position.set(L.upperShiftX * 0.45, baseTopY + totalMonoH * 0.46, -L.monoD * 0.5 - 0.006 * S);
    const rearUpperPlate = makeMesh('monolith_rear_cap', makeRoundedBox(L.monoW * 0.54, L.upperH * 0.42, 0.032 * S, 0.008 * S, 2, smooth), matTrim);
    rearUpperPlate.position.set(L.upperShiftX, upperCenterY, -L.monoD * 0.47 - 0.006 * S);
    animGroup.add(rearSpine, rearUpperPlate);

    const apertureSill = makeMesh('monolith_aperture_frame_bot', makeRoundedBox(L.monoW * 0.68, 0.028 * S, L.monoD * 0.82, 0.008 * S, 2, smooth), matMetal);
    apertureSill.position.set(0, voidCenterY - L.voidH * 0.5 + 0.004 * S, 0);
    const apertureLintel = makeMesh('monolith_aperture_frame_top', makeRoundedBox(L.monoW * 0.64, 0.028 * S, L.monoD * 0.78, 0.008 * S, 2, smooth), matMetal);
    apertureLintel.position.set(L.upperShiftX, voidCenterY + L.voidH * 0.5 - 0.004 * S, 0);
    animGroup.add(apertureSill, apertureLintel);

    const slitGeo = makeRoundedBox(0.016 * S, L.voidH * 0.72, 0.024 * S, 0.005 * S, 1, 2.4);
    const slitL = makeMesh('monolith_light_slit_l', slitGeo, matGlow, false);
    slitL.position.set(L.monoW * 0.34, voidCenterY, 0.015 * S);
    const slitR = makeMesh('monolith_light_slit_r', slitGeo, matGlow, false);
    slitR.position.set(-L.monoW * 0.32, voidCenterY, 0.015 * S);
    animGroup.add(slitL, slitR);
    slitGeo.dispose();

    const glassVane = markNamedPart(makeMesh('monolith_glass_vane', makeRoundedBox(0.036 * S, L.upperH * 0.78, L.monoD * 0.68, 0.008 * S, 2, smooth), matGlass, false));
    glassVane.position.set(L.upperShiftX - L.monoW * 0.42, upperCenterY - 0.02 * S, 0);
    animGroup.add(glassVane);

    const crownTopY = upperCenterY + L.upperH * 0.5;
    const crownCap = markNamedPart(makeMesh('monolith_crown_cap', makeRoundedBox(L.monoW * 0.66, 0.044 * S, L.monoD * 0.74, 0.012 * S, 2, smooth), matMetal));
    crownCap.position.set(L.upperShiftX, crownTopY + 0.010 * S, 0);
    const crownFin = makeMesh('monolith_crown_fin', makeRoundedBox(0.036 * S, 0.14 * S, L.monoD * 0.56, 0.010 * S, 2, smooth, 0.72), matMetal);
    crownFin.position.set(L.upperShiftX + L.monoW * 0.16, crownTopY + 0.072 * S, 0);
    animGroup.add(crownCap, crownFin);

    const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.022 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bx, by, bz] of [
        [1, L.monoW * 0.36, lowerCenterY + L.lowerH * 0.32, L.monoD * 0.5 + 0.004 * S],
        [2, -L.monoW * 0.36, lowerCenterY + L.lowerH * 0.32, L.monoD * 0.5 + 0.004 * S],
        [3, L.upperShiftX * 0.45, lowerCenterY - L.lowerH * 0.20, -L.monoD * 0.5 - 0.022 * S],
        [4, L.upperShiftX * 0.45, upperCenterY + L.upperH * 0.16, -L.monoD * 0.5 - 0.022 * S]
    ]) {
        const bolt = makeMesh(`monolith_bolt_${bi}`, boltGeo, matMetal);
        bolt.position.set(bx, by, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.upperShiftX * 0.35, voidCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));
    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const corePrism = makeMesh('monolith_core_prism', corePrismGeo, matGlow, false);
    corePrism.scale.set(0.86, 1.24, 0.86);
    corePrism.userData.allowFloat = true;
    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.012 * S, 8, 20);
    const coreBand = makeMesh('monolith_core_band', coreBandGeo, matMetal, false);
    coreBand.rotation.x = Math.PI * 0.5;
    coreBand.userData.allowFloat = true;
    corePivot.add(corePrism, coreBand);
    corePrismGeo.dispose();
    coreBandGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    if (orbitRings >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.upperShiftX * 0.35, voidCenterY + 0.02 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.016 * S, 8, 28);
        const ring1Mesh = makeMesh('monolith_orbit_ring_1', ring1Geo, matMetal, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();
        for (const [ni, ang] of [[1, 0], [2, Math.PI]]) {
            const node = makeMesh(`monolith_orbit_node_1_${ni}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            node.userData.allowFloat = true;
            ring1Off.add(node);
        }
    }
    if (orbitRings >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [L.upperShiftX * 0.35, voidCenterY + 0.02 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -9, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.52, 0.30, -0.34] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.012 * S, 8, 28);
        const ring2Mesh = makeMesh('monolith_orbit_ring_2', ring2Geo, matMetal, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();
        for (const [ni, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5]]) {
            const node = makeMesh(`monolith_orbit_node_2_${ni}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rRing2, Math.sin(ang) * L.rRing2, 0);
            node.userData.allowFloat = true;
            ring2Off.add(node);
        }
    }
    nodeGeo.dispose();

    addSocket('label_anchor', animGroup, [L.upperShiftX, crownTopY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_monolith_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}