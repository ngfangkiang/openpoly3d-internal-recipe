// Asset: concrete_bunker_shelter | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered reinforced-concrete vinyl_chibi bunker shelter with recessed blast vestibule, articulated vault door, embrasures & modular comms/sandbags.
// Rig: static_diorama + autonomous door_l_pivot (-110..0 deg outward Y swing), front_entry/roof_mount/mount_point_1 sockets, 4 analytical colliders.

export const meta = {
    id: 'concrete_bunker_shelter',
    name: 'Concrete Bunker Shelter',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_door', 'night_windows', 'equippable_sockets'],
    sceneTags: ['bunker', 'shelter', 'concrete', 'post_apocalyptic', 'fortification', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_concrete', options: ['weathered_concrete', 'olive_bunker', 'desert_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        hasCommsAndSandbags: { type: 'boolean', group: 'structure', default: true },
        doorOpenRatio: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Shelter', values: { colorway: 'weathered_concrete', accentColor: '', bunkerWidth: 4.4, hasCommsAndSandbags: true, doorOpenRatio: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pillbox', values: { colorway: 'weathered_concrete', accentColor: '', bunkerWidth: 3.8, hasCommsAndSandbags: false, doorOpenRatio: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fortified Command', values: { colorway: 'olive_bunker', accentColor: '', bunkerWidth: 5.2, hasCommsAndSandbags: true, doorOpenRatio: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Shelter', values: { colorway: 'olive_bunker', accentColor: '#FF9E2C', bunkerWidth: 4.6, hasCommsAndSandbags: true, doorOpenRatio: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Outpost', values: { colorway: 'desert_outpost', accentColor: '#00E5FF', bunkerWidth: 4.8, hasCommsAndSandbags: false, doorOpenRatio: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusted_watchtower_post', 'scrap_barricade_gate', 'portable_diesel_generator', 'wasteland_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_concrete', 'olive_bunker', 'desert_outpost'], 'weathered_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.8, 5.2, 4.4);
    const hasCommsAndSandbags = options.hasCommsAndSandbags !== undefined ? Boolean(options.hasCommsAndSandbags) : true;
    const doorOpenRatio = clamp(options.doorOpenRatio, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, hasCommsAndSandbags, doorOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_concrete: { concrete: '#838990', trim: '#5B626B', earth: '#6D655A', steel: '#4D5660', iron: '#343A42', hazard: '#D89B2B', sandbag: '#B8A27E', glow: '#FF9E2C', beacon: '#FF3B4E' },
        olive_bunker: { concrete: '#727A6E', trim: '#4F574B', earth: '#5F5B4F', steel: '#465249', iron: '#2F3631', hazard: '#E0A32E', sandbag: '#A99672', glow: '#FFB84D', beacon: '#FF4040' },
        desert_outpost: { concrete: '#B8A890', trim: '#8B7B65', earth: '#9E8562', steel: '#5B5955', iron: '#3A3835', hazard: '#D97B29', sandbag: '#CCB38A', glow: '#00E5FF', beacon: '#FF6A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.15) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        apronH: 0.06 * S,
        wallW: bunkerWidth * S,
        wallH: 2.42 * S,
        wallD: 3.45 * S,
        wallTaper: 0.88,
        roofW: (bunkerWidth + 0.24) * S,
        roofH: 0.42 * S,
        roofD: 3.68 * S,
        parapetH: 0.16 * S,
        vestibuleW: 1.32 * S,
        vestibuleH: 1.88 * S,
        vestibuleD: 0.42 * S,
        entryX: -bunkerWidth * 0.22 * S,
        slitX: bunkerWidth * 0.20 * S,
        slitW: Math.min(1.42, bunkerWidth * 0.30) * S,
        slitH: 0.54 * S,
        rHatch: 0.50 * S,
        rWheel: 0.21 * S,
        rDish: 0.44 * S,
        rMast: 0.045 * S,
        rBeacon: 0.065 * S
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: weatherOpt });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.04, weathering: weatherOpt });
    const matEarth = makeMat('mat_bunker_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.01 });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84 });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.14 });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_concrete;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_earth) matByName.mat_bunker_earth.color.set(p.earth);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.24);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.30);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.75);
        }
    });

    // Plinth & concrete foundation apron
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4, 0.96), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('bunker_apron', makeRoundedBox(L.wallW + 0.56 * S, L.apronH, L.wallD + 0.72 * S, 0.03 * S, 2, 2.45), matTrim);
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.015 * S, 0.06 * S);
    animGroup.add(apron);

    const wallBaseY = L.plinthH + L.apronH - 0.03 * S;
    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH));

    // Primary tapered concrete bunker shell + reinforced dado skirt
    const mainBody = markNamedPart(makeMesh('bunker_main_body', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.35, L.wallTaper)), matConcrete));
    mainBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBody);

    const baseSkirt = makeMesh('bunker_base_skirt', makeRoundedBox(L.wallW + 0.12 * S, 0.44 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.45, 0.96), matTrim);
    baseSkirt.position.set(0, wallBaseY + 0.22 * S, 0);
    animGroup.add(baseSkirt);

    // Corner armored concrete buttresses
    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH - 0.06 * S, 0.36 * S, 0.05 * S, 2, 2.4, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const butt = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matTrim);
            butt.position.set(sx * (L.wallW * 0.465), wallBaseY + (L.wallH - 0.06 * S) * 0.5, sz * (L.wallD * 0.465));
            animGroup.add(butt);
        }
    }
    buttGeo.dispose();

    // Heavy blast roof slab + inset roof parapet deck
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofSlab = markNamedPart(makeMesh('bunker_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.11 * S, 2, 2.35, 0.94)), matConcrete));
    roofSlab.position.set(0, roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);

    const roofTopY = roofBaseY + L.roofH;
    const roofParapet = makeMesh('bunker_roof_parapet', makeRoundedBox(L.roofW - 0.44 * S, L.parapetH, L.roofD - 0.44 * S, 0.05 * S, 2, 2.45), matTrim);
    roofParapet.position.set(0, roofTopY + L.parapetH * 0.5 - 0.02 * S, 0);
    animGroup.add(roofParapet);
    const deckTopY = roofTopY + L.parapetH - 0.02 * S;

    // Front recessed blast vestibule (+Z)
    const vestZ = L.wallD * 0.5 + 0.10 * S;
    const vestibule = markNamedPart(makeMesh('bunker_vestibule', makeRecessedPanel(L.vestibuleW, L.vestibuleH, L.vestibuleD, 0.14 * S, 0.28 * S, 0.03 * S), matTrim));
    vestibule.position.set(L.entryX, wallBaseY + L.vestibuleH * 0.5, vestZ);
    animGroup.add(vestibule);

    const vestFrontZ = vestZ + L.vestibuleD * 0.5;
    const entryHood = makeMesh('bunker_entry_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.vestibuleW + 0.34 * S, 0.18 * S, 0.68 * S, 0.04 * S, 2, 2.4)), matConcrete);
    entryHood.position.set(L.entryX, wallBaseY + L.vestibuleH + 0.08 * S, vestFrontZ + 0.16 * S);
    animGroup.add(entryHood);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `entry_hood_gusset_${sgn > 0 ? 'l' : 'r'}`,
            [L.entryX + sgn * (L.vestibuleW * 0.46), wallBaseY + L.vestibuleH - 0.38 * S, vestFrontZ - 0.04 * S],
            [L.entryX + sgn * (L.vestibuleW * 0.46), wallBaseY + L.vestibuleH + 0.02 * S, vestFrontZ + 0.40 * S],
            0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Articulated blast door (zeroed door_l_pivot at -X hinge, outward -Y swing into clear space)
    const doorW = L.vestibuleW - 0.28 * S;
    const doorH = L.vestibuleH - 0.22 * S;
    const doorD = 0.12 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.entryX - doorW * 0.5, wallBaseY + doorH * 0.5 + 0.04 * S, vestFrontZ + 0.02 * S], {
        role: 'blast_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }, defaultOpenRatio: doorOpenRatio
    }));
    const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -doorOpenRatio * (Math.PI * 0.54), 0] });

    const doorPanel = markNamedPart(makeMesh('bunker_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorD, 0.03 * S, 2, 2.45)), matSteel));
    doorPanel.position.set(doorW * 0.5, 0, doorD * 0.5);
    doorOffset.add(doorPanel);

    const ribGeo = makeRoundedBox(doorW - 0.12 * S, 0.09 * S, 0.045 * S, 0.015 * S, 1, 2.5);
    for (const [ri, ry] of [[1, doorH * 0.32], [2, -doorH * 0.32]]) {
        const rib = makeMesh(`blast_door_rib_${ri}`, ribGeo, matHazard);
        rib.position.set(doorW * 0.5, ry, doorD + 0.012 * S);
        doorOffset.add(rib);
    }
    ribGeo.dispose();

    const hingeGeo = makeRoundedBox(0.11 * S, 0.20 * S, 0.11 * S, 0.025 * S, 1, 2.5);
    for (const [hi, hy] of [[1, doorH * 0.32], [2, -doorH * 0.32]]) {
        const knuckle = makeMesh(`blast_door_hinge_${hi}`, hingeGeo, matIron);
        knuckle.position.set(0.02 * S, hy, 0.03 * S);
        doorOffset.add(knuckle);
    }
    hingeGeo.dispose();

    // Blast door locking handwheel
    const wheelCenterX = doorW * 0.68;
    const wheelCenterZ = doorD + 0.075 * S;
    const wheelHub = makeMesh('blast_wheel_hub', makeLatheProfile([[0, -0.04 * S], [0.065 * S, -0.04 * S], [0.075 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 12), matIron);
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelHub.position.set(wheelCenterX, 0, wheelCenterZ - 0.02 * S);
    doorOffset.add(wheelHub);

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rimPts.push([wheelCenterX + Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, wheelCenterZ + 0.02 * S]);
    }
    const wheelRim = makeMesh('blast_wheel_rim', makeTaperedTube(rimPts, 0.024 * S, 20, 8, { closed: true }), matHazard);
    doorOffset.add(wheelRim);
    for (let sp = 0; sp < 3; sp++) {
        const a = (sp / 3) * Math.PI * 2;
        makeStrutBetween(`blast_wheel_spoke_${sp + 1}`, [wheelCenterX, 0, wheelCenterZ + 0.015 * S], [wheelCenterX + Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, wheelCenterZ + 0.02 * S], 0.016 * S, matIron, { parent: doorOffset, embed: 0.012 * S });
    }

    // Overhead bulkhead warning lamp above entry hood
    const lampY = wallBaseY + L.vestibuleH + 0.28 * S;
    const lampBase = makeMesh('bunker_lamp_base', makeRoundedBox(0.28 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.5), matIron);
    lampBase.position.set(L.entryX, lampY, vestFrontZ - 0.02 * S);
    const lampBulb = makeMesh('bunker_lamp_dome', makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.08 * S, 0.09 * S], [0.045 * S, 0.14 * S], [0, 0.15 * S]], 10), matGlow, false);
    lampBulb.rotation.x = Math.PI * 0.5;
    lampBulb.position.set(L.entryX, lampY, vestFrontZ + 0.04 * S);
    animGroup.add(lampBase, lampBulb);
    makeStrutBetween('bunker_lamp_conduit', [L.entryX, lampY + 0.06 * S, vestFrontZ - 0.04 * S], [L.entryX, roofBaseY + 0.08 * S, L.wallD * 0.5 * L.wallTaper - 0.02 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // Front recessed observation embrasure (+Z, right of entry)
    const slitY = wallBaseY + 1.48 * S;
    const zWallSlit = L.wallD * 0.5 * taperAtY(slitY - L.slitH * 0.5);
    const frontSlit = markNamedPart(makeMesh('bunker_front_embrasure', makeRecessedPanel(L.slitW, L.slitH, 0.30 * S, 0.09 * S, 0.16 * S, 0.024 * S), matTrim));
    frontSlit.position.set(L.slitX, slitY, zWallSlit + 0.04 * S);
    animGroup.add(frontSlit);

    const frontGlow = makeMesh('bunker_front_slit_glow', makeRoundedBox(L.slitW - 0.22 * S, L.slitH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    frontGlow.position.set(L.slitX, slitY, zWallSlit + 0.065 * S);
    animGroup.add(frontGlow);

    const barGeo = makeRoundedBox(0.045 * S, L.slitH - 0.16 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    for (let b = -1; b <= 1; b++) {
        const bar = makeMesh(`front_slit_bar_${b + 2}`, barGeo, matIron);
        bar.position.set(L.slitX + b * (L.slitW * 0.24), slitY, zWallSlit + 0.14 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 512px industrial bunker stencil decal on unobstructed front concrete brow
    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A32E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 34, 0);
            ctx2d.lineTo(i * 64 + 10, 48);
            ctx2d.lineTo(i * 64 - 24, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2EFE6';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHELTER 04', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = '#E0A32E';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('BLAST ZONE // LEVEL B', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });
    const signPlate = makeMesh('bunker_sign_plate', makeRoundedBox(0.92 * S, 0.44 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSteel);
    signPlate.position.set(L.slitX, wallBaseY + 0.72 * S, L.wallD * 0.5 * taperAtY(wallBaseY + 0.50 * S) + 0.03 * S);
    animGroup.add(signPlate);
    mountSurfaceDecal('bunker_front_stencil', signPlate, stencilMat, [0.84 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Side armored embrasures (+X / -X using upAxis directly, zero manual rotation)
    const xWallSlit = L.wallW * 0.5 * taperAtY(slitY - 0.24 * S);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sideSlit = makeMesh(`bunker_side_embrasure_${sideTag}`, makeRecessedPanel(0.28 * S, 0.48 * S, 1.12 * S, 0.08 * S, 0.16 * S, 0.022 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideSlit.position.set(sgn * (xWallSlit + 0.04 * S), slitY, 0.12 * S);
        const sideGlow = makeMesh(`bunker_side_glow_${sideTag}`, makeRoundedBox(0.04 * S, 0.26 * S, 0.88 * S, 0.01 * S, 1, 2.6), matGlow, false);
        sideGlow.position.set(sgn * (xWallSlit + 0.065 * S), slitY, 0.12 * S);
        const sideHood = makeMesh(`bunker_side_hood_${sideTag}`, makeRoundedBox(0.24 * S, 0.10 * S, 1.24 * S, 0.02 * S, 1, 2.5), matSteel);
        sideHood.position.set(sgn * (xWallSlit + 0.12 * S), slitY + 0.28 * S, 0.12 * S);
        animGroup.add(sideSlit, sideGlow, sideHood);
    }

    // Side utility junction box & conduit (-X flank for rich 3/4 detail)
    const utilX = -(L.wallW * 0.5 * taperAtY(wallBaseY + 0.45 * S) + 0.08 * S);
    const utilBox = makeMesh('bunker_utility_box', makeRoundedBox(0.24 * S, 0.62 * S, 0.54 * S, 0.03 * S, 1, 2.5), matSteel);
    utilBox.position.set(utilX, wallBaseY + 0.72 * S, -0.78 * S);
    animGroup.add(utilBox);
    const conduitPts = [[utilX + 0.04 * S, wallBaseY + 1.00 * S, -0.78 * S], [utilX - 0.02 * S, wallBaseY + 1.56 * S, -0.78 * S], [utilX + 0.18 * S, wallBaseY + 1.98 * S, -0.78 * S]];
    animGroup.add(makeMesh('bunker_side_conduit', makeTaperedTube(conduitPts, 0.028 * S, 10, 8), matIron));

    // Back facade (-Z): emergency escape hatch, twin armored air vents, diesel muffler box
    const rearWallZ = -(L.wallD * 0.5 * taperAtY(wallBaseY + 0.20 * S));
    const rearHatch = markNamedPart(makeMesh('bunker_rear_hatch', makeRecessedPanel(0.96 * S, 1.32 * S, 0.30 * S, 0.10 * S, 0.16 * S, 0.022 * S, { upAxis: '-z' }), matSteel));
    rearHatch.position.set(0.55 * S, wallBaseY + 0.72 * S, rearWallZ - 0.03 * S);
    animGroup.add(rearHatch);

    const rearHazardMat = makeCanvasDecal('mat_rear_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D89B2B';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0); ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 12, h); ctx2d.lineTo(i * 48 - 36, h);
            ctx2d.closePath(); ctx2d.fill();
        }
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.12 });
    const rearPlate = makeMesh('bunker_rear_plate', makeRoundedBox(0.68 * S, 0.24 * S, 0.05 * S, 0.01 * S, 1, 2.5), matIron);
    rearPlate.position.set(0.55 * S, wallBaseY + 1.54 * S, -(L.wallD * 0.5 * taperAtY(wallBaseY + 1.42 * S) + 0.03 * S));
    animGroup.add(rearPlate);
    mountSurfaceDecal('bunker_rear_stripe', rearPlate, rearHazardMat, [0.62 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });

    const ventGeo = makeRoundedBox(0.62 * S, 0.48 * S, 0.34 * S, 0.04 * S, 2, 2.4);
    for (const [vi, vx] of [[1, -0.72 * S], [2, -1.48 * S]]) {
        const vHood = makeMesh(`bunker_rear_vent_${vi}`, ventGeo, matTrim);
        vHood.position.set(vx, wallBaseY + 1.62 * S, -(L.wallD * 0.5 * taperAtY(wallBaseY + 1.40 * S) + 0.06 * S));
        animGroup.add(vHood);
    }
    ventGeo.dispose();

    const mufflerBox = makeMesh('bunker_rear_muffler', makeRoundedBox(0.88 * S, 0.72 * S, 0.42 * S, 0.05 * S, 2, 2.45), matIron);
    mufflerBox.position.set(-1.05 * S, wallBaseY + 0.42 * S, rearWallZ - 0.16 * S);
    animGroup.add(mufflerBox);

    // Top-down roof deck details: asymmetric escape cupola, twin air-filter vents, 4 lifting lugs
    const cupX = -L.roofW * 0.24;
    const cupZ = 0.22 * S;
    const cupolaBase = markNamedPart(makeMesh('bunker_roof_cupola', makeLatheProfile([[0, 0], [L.rHatch + 0.10 * S, 0], [L.rHatch + 0.06 * S, 0.26 * S], [L.rHatch, 0.30 * S], [0, 0.30 * S]], 16), matTrim));
    cupolaBase.position.set(cupX, deckTopY - 0.02 * S, cupZ);
    const cupolaLid = makeMesh('bunker_cupola_lid', makeLatheProfile([[0, 0], [L.rHatch, 0], [L.rHatch - 0.04 * S, 0.10 * S], [L.rHatch * 0.45, 0.15 * S], [0, 0.16 * S]], 16), matSteel);
    cupolaLid.position.set(cupX, deckTopY + 0.26 * S, cupZ);
    const cupolaHandle = makeMesh('bunker_cupola_handle', makeRoundedBox(0.32 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matHazard);
    cupolaHandle.position.set(cupX, deckTopY + 0.43 * S, cupZ);
    animGroup.add(cupolaBase, cupolaLid, cupolaHandle);

    const roofVentGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.24 * S], [0.29 * S, 0.28 * S], [0.26 * S, 0.34 * S], [0, 0.36 * S]], 12);
    for (const [rvi, rvx, rvz] of [[1, L.roofW * 0.14, 0.46 * S], [2, L.roofW * 0.26, -0.58 * S]]) {
        const rv = makeMesh(`bunker_roof_vent_${rvi}`, roofVentGeo, matSteel);
        rv.position.set(rvx, deckTopY - 0.02 * S, rvz);
        animGroup.add(rv);
    }
    roofVentGeo.dispose();

    const lugGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`bunker_roof_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
            lug.position.set(sx * (L.roofW * 0.40), roofTopY + 0.05 * S, sz * (L.roofD * 0.40));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // Structure knob: asymmetric roof comms mast + dish, clamped front-right sandbag wall, rear exhaust stack
    if (hasCommsAndSandbags) {
        const mastX = L.roofW * 0.28;
        const mastZ = -L.roofD * 0.20;
        const mastBaseY = deckTopY - 0.02 * S;
        const mastH = 1.62 * S;

        for (let t = 0; t < 3; t++) {
            const ang = (t / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `comms_tripod_${t + 1}`,
                [mastX + Math.cos(ang) * 0.36 * S, mastBaseY, mastZ + Math.sin(ang) * 0.36 * S],
                [mastX, mastBaseY + 0.56 * S, mastZ],
                0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
        const mastPole = markNamedPart(makeMesh('bunker_comms_mast', makeLatheProfile([[0, 0], [L.rMast * 1.4, 0], [L.rMast, 0.72 * S], [L.rMast * 0.65, mastH], [0, mastH]], 10), matSteel));
        mastPole.position.set(mastX, mastBaseY, mastZ);
        animGroup.add(mastPole);

        const dishProfile = [
            [0, 0], [L.rDish * 0.45, 0.04 * S], [L.rDish, 0.16 * S],
            [L.rDish * 0.94, 0.20 * S], [L.rDish * 0.42, 0.10 * S], [0, 0.06 * S]
        ];
        const commsDish = markNamedPart(makeMesh('bunker_comms_dish', makeLatheProfile(dishProfile, 16), matConcrete));
        commsDish.position.set(mastX + 0.10 * S, mastBaseY + 1.12 * S, mastZ + 0.14 * S);
        commsDish.rotation.set(Math.PI * 0.36, 0.35, 0);
        animGroup.add(commsDish);

        const feedHorn = makeMesh('comms_dish_feed', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0.05 * S, 0.28 * S], [0, 0.30 * S]], 8), matIron);
        feedHorn.position.set(mastX + 0.10 * S, mastBaseY + 1.12 * S, mastZ + 0.14 * S);
        feedHorn.rotation.set(Math.PI * 0.36, 0.35, 0);
        animGroup.add(feedHorn);

        const beacon = makeMesh('bunker_comms_beacon', makeLatheProfile([[0, 0], [L.rBeacon, 0.02 * S], [L.rBeacon, 0.10 * S], [0, 0.14 * S]], 10), matBeacon, false);
        beacon.position.set(mastX, mastBaseY + mastH - 0.02 * S, mastZ);
        animGroup.add(beacon);

        // Front-right sandbag barricade (clamped strictly inside plinth & clear of -X blast door arc)
        const bagGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.95 });
        const sbZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.48 * S);
        const sbMaxX = L.plinthW * 0.5 - 0.38 * S;
        const sbStartX = Math.max(0.32 * S, L.slitX - 0.54 * S);
        const bagCoords = [
            [sbStartX, 0, sbZ], [Math.min(sbMaxX, sbStartX + 0.54 * S), 0, sbZ], [Math.min(sbMaxX, sbStartX + 1.08 * S), 0, sbZ - 0.06 * S],
            [Math.min(sbMaxX, sbStartX + 1.24 * S), 0, sbZ - 0.52 * S],
            [sbStartX + 0.24 * S, 1, sbZ], [Math.min(sbMaxX, sbStartX + 0.80 * S), 1, sbZ - 0.02 * S], [Math.min(sbMaxX, sbStartX + 1.20 * S), 1, sbZ - 0.34 * S]
        ];
        bagCoords.forEach(([bx, tier, bz], idx) => {
            const bag = makeMesh(`bunker_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.11 * S + tier * 0.21 * S, bz);
            bag.rotation.set((rand() - 0.5) * 0.08, (idx === 3 || idx === 6 ? Math.PI * 0.44 : 0) + (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
            animGroup.add(bag);
        });
        bagGeo.dispose();

        // Rear-left vertical generator exhaust stack
        const exX = -1.28 * S;
        const exZ = rearWallZ - 0.22 * S;
        const exTopY = roofTopY + 0.62 * S;
        const exhaustPipe = makeMesh('bunker_exhaust_stack', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, exTopY - (wallBaseY + 0.66 * S)], [0, exTopY - (wallBaseY + 0.66 * S)]], 10), matIron);
        exhaustPipe.position.set(exX, wallBaseY + 0.66 * S, exZ);
        const exhaustCap = makeMesh('bunker_exhaust_cap', makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.01 * S, 1, 2.5), matSteel);
        exhaustCap.position.set(exX, exTopY + 0.03 * S, exZ);
        exhaustCap.rotation.z = 0.22;
        animGroup.add(exhaustPipe, exhaustCap);
        for (const [bi, by] of [[1, wallBaseY + 1.45 * S], [2, wallBaseY + 2.15 * S]]) {
            makeStrutBetween(`exhaust_bracket_${bi}`, [exX, by, exZ], [exX, by, -(L.wallD * 0.5 * taperAtY(by) - 0.04 * S)], 0.025 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // Standard building sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.entryX, L.plinthH + L.apronH, vestFrontZ + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.roofW * 0.24, deckTopY, L.roofD * 0.26], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    // Analytical colliders (1-6 envelopes)
    addAutoCollider(plinth, { name: 'col_bunker_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainBody, { name: 'col_bunker_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofSlab, { name: 'col_bunker_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({ name: 'col_bunker_door', type: 'box', parentNode: doorOffset, center: [doorW * 0.5, 0, doorD * 0.5], halfExtents: [doorW * 0.5, doorH * 0.5, doorD * 0.5], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}