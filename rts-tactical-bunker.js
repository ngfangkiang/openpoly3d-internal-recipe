// Asset: rts_tactical_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Tactile vinyl-chibi armored RTS bunker with 360-deg turret, recessed embrasures & asymmetric comms/barricade

export const meta = {
    id: 'rts_tactical_bunker',
    name: 'RTS Tactical Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'turret_aim', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'bunker', 'fortification', 'turret', 'military', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'desert_sand', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        turretBarrels: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        hasCommsAndBarricade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Twin Bunker', values: { colorway: 'terran_steel', accentColor: '', bunkerWidth: 4.4, turretBarrels: 'twin', hasCommsAndBarricade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'terran_steel', accentColor: '', bunkerWidth: 3.8, turretBarrels: 'single', hasCommsAndBarricade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Citadel', values: { colorway: 'crimson_vanguard', accentColor: '', bunkerWidth: 5.0, turretBarrels: 'twin', hasCommsAndBarricade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Rail', values: { colorway: 'terran_steel', accentColor: '#00E5FF', bunkerWidth: 4.4, turretBarrels: 'single', hasCommsAndBarricade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Pillbox', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', bunkerWidth: 4.7, turretBarrels: 'twin', hasCommsAndBarricade: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'rts_missile_turret', 'rts_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'desert_sand', 'crimson_vanguard'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.8, 5.0, 4.4);
    const turretBarrels = pick(options.turretBarrels, ['single', 'twin'], 'twin');
    const hasCommsAndBarricade = options.hasCommsAndBarricade !== undefined ? Boolean(options.hasCommsAndBarricade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, turretBarrels, hasCommsAndBarricade, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { concrete: '#78808C', armor: '#4C647E', trim: '#38404A', steel: '#B4C0CC', sandbag: '#B8A27A', glow: '#00E5FF', beacon: '#FF9E2C' },
        desert_sand: { concrete: '#9E8F78', armor: '#C4A26B', trim: '#4A433A', steel: '#A8B2BC', sandbag: '#D2BC8E', glow: '#FF9E2C', beacon: '#FF6B35' },
        crimson_vanguard: { concrete: '#6A6E78', armor: '#96343E', trim: '#333842', steel: '#BAC4CE', sandbag: '#A89472', glow: '#FF9E2C', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.84;
    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (bunkerWidth + 1.25) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        wallW: bunkerWidth * S,
        wallH: 2.02 * S,
        wallD: 3.65 * S,
        roofW: (bunkerWidth * 0.84) * S,
        roofH: 0.34 * S,
        roofD: 3.05 * S,
        rSlew: 0.90 * S,
        slewH: 0.20 * S,
        turretW: 1.56 * S,
        turretH: 0.64 * S,
        turretD: 1.72 * S,
        barrelLen: (turretBarrels === 'single' ? 1.55 : 1.36) * S,
        recoilStroke: 0.24 * S
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', { color: pal.armor, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.24 });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_bunker_optic_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false });
    const matGlow = makeMat('mat_bunker_visor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.18, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.28, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    const stencilMat = makeCanvasDecal('mat_bunker_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B84B';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E8B84B';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(34 + i * 76, h - 78);
            ctx2d.lineTo(74 + i * 76, h - 78);
            ctx2d.lineTo(54 + i * 76, h - 34);
            ctx2d.lineTo(14 + i * 76, h - 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('B-04', w * 0.5, h * 0.38, w * 0.80);
        ctx2d.fillStyle = '#E8B84B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('SEC-7', w * 0.5, h * 0.66, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    const roofPadMat = makeCanvasDecal('mat_bunker_roof_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B84B';
        ctx2d.lineWidth = 16;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#E8B84B';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.36, w * 0.80);
        ctx2d.fillStyle = '#EDF2F7';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('TURRET ZONE', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_visor_glow) {
            matByName.mat_bunker_visor_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_visor_glow, g, 0.32);
            setNightEmissive(matByName.mat_bunker_visor_glow, g, 1.55);
        }
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_bunker_beacon, p.beacon, 0.28);
            setNightEmissive(matByName.mat_bunker_beacon, p.beacon, 1.65);
        }
    });

    // 1. Reinforced Concrete Plinth & Base Skirt
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const baseSkirt = makeMesh('bunker_base_skirt', makeRoundedBox(L.wallW + 0.16 * S, 0.42 * S, L.wallD + 0.16 * S, 0.05 * S, 2, 2.4, 0.94), matTrim);
    baseSkirt.position.set(0, wallBaseY + 0.21 * S, 0);
    animGroup.add(baseSkirt);

    // 2. Battered Main Armored Hull
    const hullMesh = markNamedPart(makeMesh('bunker_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.35, L.wallTaper), matConcrete));
    hullMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hullMesh);

    // 4 Corner Sloped Armor Buttresses
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, L.wallH + 0.06 * S, 0.58 * S, 0.06 * S, 2, 2.4, 0.74));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            b.position.set(sx * (L.wallW * 0.46), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // Helper for tapered wall surface distance at height y
    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // 3. Front Infantry Blast Door (Left-of-center +Z, recessed proud of tapered wall)
    const doorX = -0.82 * S;
    const doorH = 1.48 * S;
    const doorW = 1.04 * S;
    const doorD = 0.26 * S;
    const doorBotY = wallBaseY + 0.02 * S;
    const doorWallZ = L.wallD * 0.5 * taperAtY(doorBotY);
    const doorFrame = markNamedPart(makeMesh('bunker_front_door', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(doorX, doorBotY + doorH * 0.5, doorWallZ + doorD * 0.5 - 0.04 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('bunker_door_leaf', makeRoundedBox(doorW - 0.26 * S, doorH - 0.26 * S, 0.06 * S, 0.015 * S, 1, 2.5), matArmor);
    doorPanel.position.set(doorX, doorBotY + doorH * 0.5, doorWallZ + 0.04 * S);
    animGroup.add(doorPanel);

    const doorHandle = makeMesh('bunker_door_wheel', makeLatheProfile([[0, -0.025 * S], [0.11 * S, -0.025 * S], [0.12 * S, 0], [0.11 * S, 0.025 * S], [0, 0.025 * S]], 10), matSteel);
    doorHandle.rotation.x = Math.PI * 0.5;
    doorHandle.position.set(doorX + 0.18 * S, doorBotY + doorH * 0.48, doorWallZ + 0.09 * S);
    animGroup.add(doorHandle);

    const doorRamp = makeMesh('bunker_entry_ramp', makeRoundedBox(doorW + 0.16 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4), matSteel);
    doorRamp.position.set(doorX, L.plinthH + 0.05 * S, doorWallZ + 0.26 * S);
    animGroup.add(doorRamp);

    const doorBrow = makeMesh('bunker_door_brow', makeRoundedBox(doorW + 0.24 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.4), matArmor);
    doorBrow.position.set(doorX, doorBotY + doorH + 0.06 * S, doorWallZ + 0.14 * S);
    doorBrow.rotation.x = 0.18;
    animGroup.add(doorBrow);

    mountSurfaceDecal('bunker_door_stencil', doorPanel, stencilMat, [0.44 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. 4-Sided Armored Firing Embrasures (Front-Right, Back, Left, Right)
    const slitY = wallBaseY + 1.24 * S;
    const slitH = 0.56 * S;
    const slitD = 0.24 * S;
    const slitBotTaper = taperAtY(slitY - slitH * 0.5);
    const embrasures = [
        { id: 'front', w: 1.46 * S, x: 0.68 * S, z: L.wallD * 0.5 * slitBotTaper + slitD * 0.5 - 0.03 * S, ry: 0, tilt: -slopeZ },
        { id: 'back', w: 1.72 * S, x: 0, z: -(L.wallD * 0.5 * slitBotTaper + slitD * 0.5 - 0.03 * S), ry: Math.PI, tilt: -slopeZ },
        { id: 'left', w: 1.54 * S, x: L.wallW * 0.5 * slitBotTaper + slitD * 0.5 - 0.03 * S, z: 0, ry: Math.PI * 0.5, tilt: -slopeX },
        { id: 'right', w: 1.54 * S, x: -(L.wallW * 0.5 * slitBotTaper + slitD * 0.5 - 0.03 * S), ry: -Math.PI * 0.5, z: 0, tilt: -slopeX }
    ];
    for (const em of embrasures) {
        const frame = makeMesh(`bunker_slit_frame_${em.id}`, makeRecessedPanel(em.w, slitH, slitD, 0.10 * S, 0.14 * S, 0.018 * S), matTrim);
        frame.position.set(em.x, slitY, em.z);
        frame.rotation.set(0, em.ry, 0);
        frame.rotateX(em.tilt);

        const glow = makeMesh(`bunker_slit_glow_${em.id}`, makeRoundedBox(em.w - 0.28 * S, 0.13 * S, 0.05 * S, 0.012 * S, 1, 2.5), matGlow, false);
        glow.position.set(em.x + Math.sin(em.ry) * 0.01 * S, slitY, em.z + Math.cos(em.ry) * 0.01 * S);
        glow.rotation.set(0, em.ry, 0);
        glow.rotateX(em.tilt);

        const brow = makeMesh(`bunker_slit_brow_${em.id}`, makeRoundedBox(em.w + 0.14 * S, 0.11 * S, 0.34 * S, 0.025 * S, 2, 2.4), matArmor);
        brow.position.set(em.x + Math.sin(em.ry) * 0.08 * S, slitY + slitH * 0.5 + 0.04 * S, em.z + Math.cos(em.ry) * 0.08 * S);
        brow.rotation.set(0, em.ry, 0);
        brow.rotateX(0.22);

        animGroup.add(frame, glow, brow);
    }

    // Rear Armored Exhaust Vents (Back-3/4 Polish)
    const ventGeo = makeRecessedPanel(0.76 * S, 0.52 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.016 * S);
    const ventY = wallBaseY + 0.52 * S;
    const ventZ = -(L.wallD * 0.5 * taperAtY(ventY - 0.26 * S) + 0.08 * S);
    for (const [vi, vx] of [[-0.86 * S], [0.86 * S]].map((a, idx) => [idx + 1, a[0]])) {
        const vent = makeMesh(`bunker_rear_vent_${vi}`, ventGeo, matSteel);
        vent.position.set(vx, ventY, ventZ);
        vent.rotation.y = Math.PI;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 5. Stepped Armored Roof Cap, Lifting Lugs & Turret Slew-Ring Collar
    const roofBaseY = wallBaseY + L.wallH - 0.03 * S;
    const roofCap = markNamedPart(makeMesh('bunker_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.07 * S, 2, 2.35, 0.90)), matArmor));
    roofCap.position.set(0, roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofCap);

    const roofTopY = roofBaseY + L.roofH;
    mountSurfaceDecal('bunker_roof_pad_decal', roofCap, roofPadMat, [1.28 * S, 0.64 * S], { face: '+y', offsetUV: [0, -0.96 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    const lugGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`bunker_roof_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(sx * (L.roofW * 0.38), roofTopY + 0.05 * S, sz * (L.roofD * 0.36));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.08 * S, 0],
        [L.rSlew + 0.04 * S, L.slewH * 0.65],
        [L.rSlew - 0.04 * S, L.slewH],
        [0, L.slewH]
    ], 16);
    const slewRing = markNamedPart(makeMesh('bunker_slew_ring', slewRingGeo, matSteel));
    slewRing.position.set(0, roofTopY - 0.02 * S, 0);
    animGroup.add(slewRing);

    // 6. 360-Degree Rotating Roof Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const yawPivotY = roofTopY + L.slewH - 0.02 * S;
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHull = markNamedPart(makeMesh('turret_armored_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.09 * S, 2, 2.3, 0.82)), matArmor));
    turretHull.position.set(0, L.turretH * 0.5 + 0.02 * S, -0.08 * S);
    turretYaw.add(turretHull);

    const turretCheekL = makeMesh('turret_cheek_l', makeRoundedBox(0.24 * S, L.turretH * 0.72, L.turretD * 0.72, 0.04 * S, 2, 2.4), matTrim);
    turretCheekL.position.set(L.turretW * 0.46, L.turretH * 0.44, -0.06 * S);
    const turretCheekR = makeMesh('turret_cheek_r', makeRoundedBox(0.24 * S, L.turretH * 0.72, L.turretD * 0.72, 0.04 * S, 2, 2.4), matTrim);
    turretCheekR.position.set(-L.turretW * 0.46, L.turretH * 0.44, -0.06 * S);
    turretYaw.add(turretCheekL, turretCheekR);

    const ammoBustle = markNamedPart(makeMesh('turret_ammo_bustle', makeRoundedBox(L.turretW * 0.76, L.turretH * 0.68, 0.56 * S, 0.05 * S, 2, 2.4), matTrim));
    ammoBustle.position.set(0, L.turretH * 0.52, -L.turretD * 0.5 - 0.16 * S);
    const ammoGlowBar = makeMesh('turret_ammo_status_bar', makeRoundedBox(L.turretW * 0.44, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    ammoGlowBar.position.set(0, L.turretH * 0.56, -L.turretD * 0.5 - 0.43 * S);
    turretYaw.add(ammoBustle, ammoGlowBar);

    const turretHatch = makeMesh('turret_top_hatch', makeLatheProfile([[0, 0], [0.34 * S, 0], [0.32 * S, 0.09 * S], [0.26 * S, 0.12 * S], [0, 0.12 * S]], 12), matSteel);
    turretHatch.position.set(-0.22 * S, L.turretH + 0.01 * S, -0.18 * S);
    turretYaw.add(turretHatch);

    // Asymmetric Turret Optics Pod (+X left) & Whip Antenna (-X right, rotates safely with turret)
    const opticPod = makeMesh('turret_optics_pod', makeRoundedBox(0.32 * S, 0.28 * S, 0.42 * S, 0.04 * S, 2, 2.4), matTrim);
    opticPod.position.set(L.turretW * 0.32, L.turretH + 0.12 * S, 0.12 * S);
    const opticLens = makeMesh('turret_optics_lens', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.04 * S], [0, 0.05 * S]], 10), matGlass, false);
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(L.turretW * 0.32, L.turretH + 0.13 * S, 0.32 * S);
    const opticLed = makeMesh('turret_optics_led', makeRoundedBox(0.08 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    opticLed.position.set(L.turretW * 0.32 + 0.09 * S, L.turretH + 0.20 * S, 0.32 * S);
    turretYaw.add(opticPod, opticLens, opticLed);

    const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.07 * S, 0.10 * S], [0, 0.10 * S]], 8), matSteel);
    antBase.position.set(-L.turretW * 0.34, L.turretH + 0.01 * S, -0.42 * S);
    turretYaw.add(antBase);
    makeStrutBetween('turret_whip_antenna', [-L.turretW * 0.34, L.turretH + 0.08 * S, -0.42 * S], [-L.turretW * 0.38, L.turretH + 0.92 * S, -0.52 * S], [0.022 * S, 0.008 * S], matSteel, { parent: turretYaw, embed: 0.02 * S });

    // Barrel Pitch & Recoil Slide Pivots
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.turretH * 0.52, L.turretD * 0.42], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const mantletGeo = makeLatheProfile([[0, -0.34 * S], [0.22 * S, -0.34 * S], [0.24 * S, -0.26 * S], [0.24 * S, 0.26 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]], 12);
    const mantlet = makeMesh('turret_gun_mantlet', mantletGeo, matTrim);
    mantlet.rotation.z = Math.PI * 0.5;
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.14 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const rBarrel = (turretBarrels === 'single' ? 0.115 : 0.078) * S;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rBarrel * 1.42, 0],
        [rBarrel * 1.42, L.barrelLen * 0.34],
        [rBarrel * 1.05, L.barrelLen * 0.38],
        [rBarrel * 0.95, L.barrelLen * 0.84],
        [rBarrel * 1.38, L.barrelLen * 0.87],
        [rBarrel * 1.38, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    const barrelOffsetsX = turretBarrels === 'twin' ? [-0.17 * S, 0.17 * S] : [0];
    for (const [bi, bx] of barrelOffsetsX.map((val, idx) => [idx + 1, val])) {
        const bMesh = markNamedPart(makeMesh(`turret_barrel_${bi}`, barrelGeo, matSteel));
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(bx, 0, -0.04 * S);
        recoilPivot.add(bMesh);
    }
    barrelGeo.dispose();

    const clampW = (turretBarrels === 'twin' ? 0.56 : 0.34) * S;
    const barrelClamp = makeMesh('turret_barrel_clamp', makeRoundedBox(clampW, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.4), matArmor);
    barrelClamp.position.set(0, 0, L.barrelLen * 0.32);
    recoilPivot.add(barrelClamp);

    // 7. Optional Asymmetric Comms Generator + Front Sandbag Barricade (Strictly Clamped to Plinth & Below yawPivotY)
    if (hasCommsAndBarricade) {
        const genW = 0.62 * S, genH = 0.96 * S, genD = 1.02 * S;
        const genX = Math.min(L.plinthW * 0.5 - genW * 0.5 - 0.06 * S, L.wallW * 0.5 + 0.14 * S);
        const genZ = -0.64 * S;
        const genBox = markNamedPart(makeMesh('bunker_comms_generator', makeRoundedBox(genW, genH, genD, 0.05 * S, 2, 2.4), matArmor));
        genBox.position.set(genX, wallBaseY + genH * 0.5, genZ);
        animGroup.add(genBox);

        const genTop = makeMesh('bunker_comms_cap', makeRoundedBox(genW + 0.06 * S, 0.12 * S, genD + 0.06 * S, 0.025 * S, 1, 2.5), matTrim);
        genTop.position.set(genX, wallBaseY + genH + 0.05 * S, genZ);
        animGroup.add(genTop);

        const beaconMesh = makeMesh('bunker_warning_beacon', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.14 * S], [0.05 * S, 0.18 * S], [0, 0.18 * S]], 10), matBeacon, false);
        beaconMesh.position.set(genX + 0.10 * S, wallBaseY + genH + 0.10 * S, genZ + 0.24 * S);
        animGroup.add(beaconMesh);

        for (const dz of [-0.24 * S, 0.24 * S]) {
            makeStrutBetween(`bunker_power_conduit_${dz > 0 ? 'f' : 'b'}`, [L.wallW * 0.44, wallBaseY + 0.68 * S, genZ + dz], [genX, wallBaseY + 0.68 * S, genZ + dz], 0.045 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        }

        // Front-Right Sandbag Barricade & Ammo Crate (clamped strictly inside plinth footprint)
        const bagZ = Math.min(L.plinthD * 0.5 - 0.26 * S, L.wallD * 0.5 + 0.34 * S);
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.64, scaleZ: 0.92, seed: 17 });
        const bagSlots = [
            [0.42 * S, L.plinthH + 0.12 * S, bagZ],
            [1.06 * S, L.plinthH + 0.12 * S, bagZ - 0.04 * S],
            [1.64 * S, L.plinthH + 0.12 * S, bagZ - 0.14 * S],
            [0.74 * S, L.plinthH + 0.34 * S, bagZ - 0.02 * S],
            [1.36 * S, L.plinthH + 0.34 * S, bagZ - 0.09 * S]
        ];
        for (const [si, [bx, by, bz]] of bagSlots.entries()) {
            const clampedX = Math.max(-(L.plinthW * 0.5 - 0.38 * S), Math.min(L.plinthW * 0.5 - 0.38 * S, bx));
            const bag = makeMesh(`bunker_sandbag_${si + 1}`, bagGeo, matSandbag);
            bag.position.set(clampedX, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.18 - 0.08, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const crateX = Math.max(-(L.plinthW * 0.5 - 0.42 * S), -L.wallW * 0.38);
        const crateZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.28 * S);
        const ammoCrate = markNamedPart(makeMesh('bunker_ammo_crate', makeRoundedBox(0.56 * S, 0.36 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTrim));
        ammoCrate.position.set(crateX, L.plinthH + 0.17 * S, crateZ);
        ammoCrate.rotation.y = 0.22;
        animGroup.add(ammoCrate);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH, doorWallZ + 0.38 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', turretYaw, [0, L.turretH + 0.14 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, hullMesh, roofCap], { name: 'col_bunker_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_bunker_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_bunker_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}