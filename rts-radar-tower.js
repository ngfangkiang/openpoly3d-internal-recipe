// Asset: rts_radar_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS radar tower with 360-degree rotating parabolic or phased-array dish, recessed bunker hatch, and asymmetric aux relay pod.

export const meta = {
    id: 'rts_radar_tower',
    name: 'RTS Radar Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['radar_sweep', 'building_exterior', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'radar', 'tower', 'comms', 'military', 'base', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_steel', options: ['allied_steel', 'olive_command', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        dishStyle: { type: 'select', group: 'structure', default: 'parabolic', options: ['parabolic', 'phased_array'] },
        hasAuxRelayPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Parabolic Array', values: { colorway: 'allied_steel', accentColor: '', towerHeight: 3.4, dishStyle: 'parabolic', hasAuxRelayPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost Dish', values: { colorway: 'olive_command', accentColor: '', towerHeight: 2.8, dishStyle: 'parabolic', hasAuxRelayPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Range Command Spire', values: { colorway: 'allied_steel', accentColor: '', towerHeight: 4.2, dishStyle: 'parabolic', hasAuxRelayPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Phased Array', values: { colorway: 'crimson_syndicate', accentColor: '#00E5FF', towerHeight: 3.6, dishStyle: 'phased_array', hasAuxRelayPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical AESA Relay', values: { colorway: 'olive_command', accentColor: '#FF9E2C', towerHeight: 3.4, dishStyle: 'phased_array', hasAuxRelayPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_laser_turret', 'rts_barracks'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_steel', 'olive_command', 'crimson_syndicate'], 'allied_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.8, 4.2, 3.4);
    const dishStyle = pick(options.dishStyle, ['parabolic', 'phased_array'], 'parabolic');
    const hasAuxRelayPod = options.hasAuxRelayPod !== undefined ? Boolean(options.hasAuxRelayPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, dishStyle, hasAuxRelayPod, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        allied_steel: { concrete: '#727A85', armor: '#9AA8B8', trim: '#39424E', faction: '#2F6FD6', dishFace: '#D6DFE8', glow: '#00E5FF' },
        olive_command: { concrete: '#777B72', armor: '#627358', trim: '#383E35', faction: '#D4A24C', dishFace: '#C8CEBE', glow: '#FF9E2C' },
        crimson_syndicate: { concrete: '#6A6D75', armor: '#555A64', trim: '#2E323A', faction: '#C93B4B', dishFace: '#B8C0CA', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.28 * S;
    const bunkerHVal = 1.45 * S;
    const shaftHVal = Math.max(1.05 * S, (towerHeight - 1.45) * S);
    const collarHVal = 0.34 * S;
    const deckYVal = plinthHVal - 0.02 * S + bunkerHVal - 0.04 * S + shaftHVal - 0.04 * S + collarHVal;
    const yawPivotYVal = deckYVal + 0.14 * S;

    const L = strictLayout({
        S,
        plinthW: 3.6 * S,
        plinthH: plinthHVal,
        plinthD: 3.6 * S,
        padW: 3.15 * S,
        padH: 0.14 * S,
        padD: 3.15 * S,
        bunkerW: 2.35 * S,
        bunkerH: bunkerHVal,
        bunkerD: 2.35 * S,
        bunkerTaper: 0.90,
        shaftW: 1.56 * S,
        shaftH: shaftHVal,
        shaftD: 1.56 * S,
        shaftTaper: 0.92,
        collarW: 1.98 * S,
        collarH: collarHVal,
        collarD: 1.98 * S,
        deckY: deckYVal,
        yawPivotY: yawPivotYVal,
        rSlew: 0.72 * S,
        rDrum: 0.64 * S,
        drumH: 0.36 * S,
        trunnionY: 0.62 * S,
        rDish: 1.18 * S,
        dishDepth: 0.44 * S,
        emitterZ: dishStyle === 'parabolic' ? 0.92 * S : 0.34 * S,
        hasAuxRelayPod: hasAuxRelayPod ? 1 : 0
    });

    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_radar_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.44, metalness: 0.18
    });
    const matSteel = makeMat('mat_radar_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotarySteel = makeMat('mat_radar_rotary_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRotaryArmor = makeMat('mat_radar_rotary_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.18, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matDishFace = makeMat('mat_radar_dish_face', 'secondary_trim', {
        color: pal.dishFace, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.70, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matEmissive = makeMat('mat_radar_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_radar_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45
    });

    registerMaterialEffect(matEmissive, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.18] });

    const matDecalBadge = makeCanvasDecal('mat_radar_badge_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.faction, accentColor: glowHex });
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('R-07', w * 0.5, h * 0.74, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    const matDecalScope = makeCanvasDecal('mat_radar_scope_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#0D1C26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (const frac of [0.32, 0.64, 0.94]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r, cy); ctx2d.lineTo(cx + r, cy);
        ctx2d.moveTo(cx, cy - r); ctx2d.lineTo(cx, cy + r);
        ctx2d.stroke();
        ctx2d.fillStyle = 'rgba(0, 229, 255, 0.28)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, r * 0.94, -0.9, -0.15);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(cx + r * 0.42, cy - r * 0.32, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('mat_radar_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 80, h);
            ctx2d.lineTo(i * 80 + 40, h);
            ctx2d.lineTo(i * 80 + 110, 0);
            ctx2d.lineTo(i * 80 + 70, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(w * 0.12, h * 0.26, w * 0.76, h * 0.48);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-RELAY', w * 0.5, h * 0.5, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_rotary_armor) matByName.mat_radar_rotary_armor.color.set(p.armor);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_faction) matByName.mat_radar_faction.color.set(p.faction);
        if (matByName.mat_radar_dish_face) matByName.mat_radar_dish_face.color.set(p.dishFace);
        if (matByName.mat_radar_emissive) {
            matByName.mat_radar_emissive.color.set(g);
            setDayEmissive(matByName.mat_radar_emissive, g, 0.28);
            setNightEmissive(matByName.mat_radar_emissive, g, 1.55);
        }
        if (matByName.mat_radar_scope_decal) {
            setDayEmissive(matByName.mat_radar_scope_decal, g, 0.25);
            setNightEmissive(matByName.mat_radar_scope_decal, g, 0.95);
        }
    });

    const baseMeshes = [];

    const plinth = markNamedPart(makeMesh('radar_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4, 0.96), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseMeshes.push(plinth);

    const upperPad = makeMesh('radar_plinth_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45), matTrim);
    upperPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(upperPad);
    baseMeshes.push(upperPad);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.36 * S, 0.34 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matConcrete);
            pier.position.set(sx * (L.plinthW * 0.5 - 0.28 * S), L.plinthH + 0.16 * S, sz * (L.plinthD * 0.5 - 0.28 * S));
            animGroup.add(pier);
            baseMeshes.push(pier);
        }
    }
    pierGeo.dispose();

    const bunkerBaseY = L.plinthH + L.padH - 0.04 * S;
    const bunkerMesh = markNamedPart(makeMesh('radar_bunker_base', makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.08 * S, 2, 2.4, L.bunkerTaper), matArmor));
    bunkerMesh.position.set(0, bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunkerMesh);
    baseMeshes.push(bunkerMesh);

    const bunkerBelt = makeMesh('bunker_faction_band', makeRoundedBox(L.bunkerW * 0.96, 0.20 * S, L.bunkerD * 0.96, 0.04 * S, 2, 2.5), matFaction);
    bunkerBelt.position.set(0, bunkerBaseY + L.bunkerH - 0.16 * S, 0);
    animGroup.add(bunkerBelt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.bunkerH + 0.06 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.80));
    for (const [bi, bx, bz, ry] of [
        ['fl', L.bunkerW * 0.46, L.bunkerD * 0.46, Math.PI * 0.25],
        ['fr', -L.bunkerW * 0.46, L.bunkerD * 0.46, -Math.PI * 0.25],
        ['bl', L.bunkerW * 0.46, -L.bunkerD * 0.46, Math.PI * 0.75],
        ['br', -L.bunkerW * 0.46, -L.bunkerD * 0.46, -Math.PI * 0.75]
    ]) {
        const b = makeMesh(`bunker_buttress_${bi}`, buttressGeo, matTrim);
        b.position.set(bx, bunkerBaseY + L.bunkerH * 0.48, bz);
        b.rotation.y = ry;
        animGroup.add(b);
        baseMeshes.push(b);
    }
    buttressGeo.dispose();

    const hatchW = 0.98 * S, hatchH = 1.08 * S, hatchD = 0.22 * S, hatchRecess = 0.12 * S;
    const hatchBotY = bunkerBaseY + 0.10 * S;
    const zBunkerWall = L.bunkerD * 0.5 * (1 - (1 - L.bunkerTaper) * ((hatchBotY - bunkerBaseY) / L.bunkerH));
    const hatchCenterZ = zBunkerWall + hatchD * 0.5 - (hatchD - hatchRecess) + 0.04 * S;
    const hatchMesh = markNamedPart(makeMesh('bunker_front_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.10 * S, hatchRecess, 0.02 * S), matTrim));
    hatchMesh.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(hatchMesh);

    const hatchAwning = makeMesh('bunker_hatch_visor', bakeConvexEdgeHighlight(makeRoundedBox(hatchW + 0.18 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matSteel);
    hatchAwning.position.set(0, hatchBotY + hatchH + 0.06 * S, hatchCenterZ + 0.14 * S);
    hatchAwning.rotation.x = 0.16;
    animGroup.add(hatchAwning);

    const entryStep = makeMesh('bunker_entry_step', makeRoundedBox(hatchW + 0.26 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5), matConcrete);
    entryStep.position.set(0, L.plinthH + 0.06 * S, L.bunkerD * 0.5 + 0.22 * S);
    animGroup.add(entryStep);

    mountSurfaceDecal('radar_hatch_badge', hatchMesh, matDecalBadge, [0.56 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearVentD = 0.22 * S, rearVentRecess = 0.12 * S;
    const rearVent = markNamedPart(makeMesh('bunker_rear_exhaust_bay', makeRecessedPanel(1.16 * S, 0.88 * S, rearVentD, 0.09 * S, rearVentRecess, 0.02 * S, { upAxis: '-z' }), matTrim));
    rearVent.position.set(0, bunkerBaseY + 0.72 * S, -(zBunkerWall + rearVentD * 0.5 - (rearVentD - rearVentRecess) + 0.04 * S));
    animGroup.add(rearVent);

    const slatGeo = makeRoundedBox(0.92 * S, 0.055 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`rear_louver_slat_${si + 1}`, slatGeo, matSteel);
        slat.position.set(0, bunkerBaseY + 0.46 * S + si * 0.17 * S, rearVent.position.z - 0.03 * S);
        slat.rotation.x = -0.28;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const sideIntake = makeMesh('bunker_left_intake', makeRecessedPanel(0.22 * S, 0.72 * S, 0.96 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matTrim);
    sideIntake.position.set(zBunkerWall + 0.04 * S, bunkerBaseY + 0.74 * S, 0);
    animGroup.add(sideIntake);

    const dialHousing = makeMesh('bunker_scope_bezel', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.04 * S], [0.20 * S, 0.12 * S], [0, 0.12 * S]
    ], 20), matSteel);
    dialHousing.rotation.z = -Math.PI * 0.5;
    dialHousing.position.set(L.bunkerW * 0.47, bunkerBaseY + 0.74 * S, 0.52 * S);
    animGroup.add(dialHousing);

    mountSurfaceDecal('bunker_scope_face', dialHousing, matDecalScope, [0.34 * S, 0.34 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const shaftBaseY = bunkerBaseY + L.bunkerH - 0.04 * S;
    const shaftMesh = markNamedPart(makeMesh('radar_tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, 2.4, L.shaftTaper), matArmor));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    baseMeshes.push(shaftMesh);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.shaftH - 0.08 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    for (const [ri, rx, rz, ry] of [
        ['f', 0, L.shaftD * 0.48, 0],
        ['b', 0, -L.shaftD * 0.48, 0],
        ['l', L.shaftW * 0.48, 0, Math.PI * 0.5],
        ['r', -L.shaftW * 0.48, 0, Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`shaft_vertical_rib_${ri}`, ribGeo, matTrim);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.5, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const visorBand = makeMesh('shaft_sensor_visor', makeRoundedBox(L.shaftW * 0.68, 0.20 * S, 0.12 * S, 0.025 * S, 2, 2.5), matGlass, false);
    visorBand.position.set(0, shaftBaseY + L.shaftH * 0.68, L.shaftD * 0.47);
    animGroup.add(visorBand);

    const visorGlowStrip = makeMesh('shaft_status_strip', makeRoundedBox(L.shaftW * 0.56, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matEmissive, false);
    visorGlowStrip.position.set(0, shaftBaseY + L.shaftH * 0.68, L.shaftD * 0.44);
    animGroup.add(visorGlowStrip);

    const collarBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const collarMesh = markNamedPart(makeMesh('radar_deck_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.4, 1.06)), matTrim));
    collarMesh.position.set(0, collarBaseY + L.collarH * 0.5, 0);
    animGroup.add(collarMesh);
    baseMeshes.push(collarMesh);

    const collarStripe = makeMesh('radar_deck_faction_trim', makeRoundedBox(L.collarW + 0.05 * S, 0.09 * S, L.collarD + 0.05 * S, 0.025 * S, 2, 2.5), matFaction);
    collarStripe.position.set(0, collarBaseY + L.collarH * 0.72, 0);
    animGroup.add(collarStripe);

    for (const sx of [-1, 1]) {
        const stackTopY = Math.min(collarBaseY + 0.12 * S, L.yawPivotY - 0.18 * S);
        makeStrutBetween(`rear_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, [sx * 0.54 * S, bunkerBaseY + L.bunkerH - 0.12 * S, -L.shaftD * 0.56], [sx * 0.54 * S, stackTopY, -L.shaftD * 0.56], [0.095 * S, 0.08 * S], matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 10 });
        const cowl = makeMesh(`exhaust_cowl_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.20 * S, 0.10 * S, 0.22 * S, 0.025 * S, 1, 2.5), matTrim);
        cowl.position.set(sx * 0.54 * S, stackTopY + 0.03 * S, -L.shaftD * 0.58);
        animGroup.add(cowl);
    }

    const slewRing = markNamedPart(makeMesh('radar_slew_ring', makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.06 * S, 0],
        [L.rSlew + 0.06 * S, 0.07 * S],
        [L.rSlew - 0.03 * S, 0.14 * S],
        [L.rSlew + 0.02 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 24), matSteel));
    slewRing.position.set(0, L.deckY - 0.02 * S, 0);
    animGroup.add(slewRing);

    const auxMeshes = [];
    if (hasAuxRelayPod) {
        const podW = 0.64 * S, podH = 0.88 * S, podD = 0.94 * S;
        const podX = -(L.bunkerW * 0.5 + podW * 0.5 - 0.10 * S);
        const podZ = -0.18 * S;
        const podY = L.plinthH + podH * 0.5 - 0.02 * S;
        const auxPod = markNamedPart(makeMesh('aux_relay_generator_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.05 * S, 2, 2.45)), matArmor));
        auxPod.position.set(podX, podY, podZ);
        animGroup.add(auxPod);
        auxMeshes.push(auxPod);

        const auxCap = makeMesh('aux_relay_cap', makeRoundedBox(podW + 0.06 * S, 0.12 * S, podD + 0.06 * S, 0.03 * S, 2, 2.5), matTrim);
        auxCap.position.set(podX, podY + podH * 0.5 + 0.03 * S, podZ);
        animGroup.add(auxCap);
        auxMeshes.push(auxCap);

        const finGeo = makeRoundedBox(0.08 * S, 0.52 * S, 0.10 * S, 0.015 * S, 1, 2.5);
        for (let fi = 0; fi < 4; fi++) {
            const fin = makeMesh(`aux_heatsink_fin_${fi + 1}`, finGeo, matSteel);
            fin.position.set(podX - podW * 0.5 - 0.02 * S, podY, podZ - 0.27 * S + fi * 0.18 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        mountSurfaceDecal('aux_pod_hazard_stencil', auxPod, matDecalHazard, [0.54 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const cablePts = [
            [podX + podW * 0.22, podY + podH * 0.42, podZ + 0.14 * S],
            [podX + podW * 0.36, podY + podH * 0.72, podZ + 0.08 * S],
            [-L.shaftW * 0.52, shaftBaseY + 0.38 * S, podZ * 0.5],
            [-L.shaftW * 0.42, shaftBaseY + 0.42 * S, 0]
        ];
        const cableMesh = makeMesh('aux_power_conduit', makeTaperedTube(cablePts, [0.065 * S, 0.06 * S, 0.055 * S, 0.055 * S], 14, 8), matTrim);
        animGroup.add(cableMesh);

        const whipTopY = Math.min(podY + podH * 0.5 + 0.95 * S, L.yawPivotY - 0.22 * S);
        makeStrutBetween('aux_whip_mast', [podX - 0.12 * S, podY + podH * 0.5, podZ - 0.26 * S], [podX - 0.12 * S, whipTopY, podZ - 0.26 * S], [0.032 * S, 0.014 * S], matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        const whipBeacon = makeMesh('aux_whip_beacon', makeLatheProfile([
            [0, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.07 * S], [0, 0.095 * S]
        ], 12), matAmber, false);
        whipBeacon.position.set(podX - 0.12 * S, whipTopY - 0.01 * S, podZ - 0.26 * S);
        animGroup.add(whipBeacon);
    }

    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });
    markNamedPart(turretYawPivot);

    const drumMesh = markNamedPart(makeMesh('radar_turntable_drum', makeLatheProfile([
        [0, 0],
        [L.rDrum, 0],
        [L.rDrum + 0.04 * S, 0.08 * S],
        [L.rDrum, L.drumH],
        [0, L.drumH]
    ], 24), matRotarySteel));
    turretYawPivot.add(drumMesh);

    const rotaryHousing = markNamedPart(makeMesh('radar_rotary_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.44 * S, 1.18 * S, 0.06 * S, 2, 2.45)), matRotaryArmor));
    rotaryHousing.position.set(0, L.drumH + 0.14 * S, -0.06 * S);
    turretYawPivot.add(rotaryHousing);

    const counterweight = makeMesh('radar_counterweight', makeRoundedBox(0.84 * S, 0.34 * S, 0.42 * S, 0.05 * S, 2, 2.5), matTrim);
    counterweight.position.set(0, L.drumH + 0.14 * S, -0.68 * S);
    turretYawPivot.add(counterweight);

    const rearBeaconStem = makeMesh('turret_beacon_stem', makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.055 * S, 0.14 * S], [0, 0.14 * S]
    ], 12), matRotarySteel);
    rearBeaconStem.position.set(0, L.drumH + 0.32 * S, -0.64 * S);
    turretYawPivot.add(rearBeaconStem);

    const rearBeaconLens = makeMesh('turret_warning_beacon', makeLatheProfile([
        [0, 0], [0.075 * S, 0.03 * S], [0.072 * S, 0.11 * S], [0, 0.14 * S]
    ], 14), matAmber, false);
    rearBeaconLens.position.set(0, L.drumH + 0.45 * S, -0.64 * S);
    turretYawPivot.add(rearBeaconLens);

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.42 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`trunnion_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matRotarySteel);
        yoke.position.set(sgn * 0.52 * S, L.trunnionY - 0.12 * S, 0.02 * S);
        turretYawPivot.add(yoke);
    }
    yokeGeo.dispose();

    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, 0.02 * S], {
        role: 'dish_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 15] }
    });
    markNamedPart(barrelPitchPivot);

    const trunnionAxle = makeMesh('dish_trunnion_axle', makeLatheProfile([
        [0, -0.62 * S], [0.11 * S, -0.62 * S], [0.11 * S, 0.62 * S], [0, 0.62 * S]
    ], 16), matRotarySteel);
    trunnionAxle.rotation.z = Math.PI * 0.5;
    barrelPitchPivot.add(trunnionAxle);

    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_tilt_offset', { rot: [-0.24, 0, 0] });

    if (dishStyle === 'parabolic') {
        const dishHub = markNamedPart(makeMesh('parabolic_dish_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.44 * S, 0.06 * S, 2, 2.45)), matTrim));
        dishHub.position.set(0, 0, -0.02 * S);
        dishOffset.add(dishHub);

        const dishProfile = [
            [0, 0.04 * S],
            [0.36 * S, 0.06 * S],
            [0.72 * S, 0.16 * S],
            [1.04 * S, 0.34 * S],
            [L.rDish, L.dishDepth],
            [L.rDish + 0.05 * S, L.dishDepth - 0.02 * S],
            [1.02 * S, 0.26 * S],
            [0.64 * S, 0.08 * S],
            [0.28 * S, -0.02 * S],
            [0, -0.04 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 28);
        const dishMesh = markNamedPart(makeMesh('parabolic_radar_dish', dishGeo, matDishFace));
        dishMesh.rotation.x = Math.PI * 0.5;
        dishMesh.position.set(0, 0, 0.16 * S);
        dishOffset.add(dishMesh);

        const rimRing = makeMesh('parabolic_dish_rim', makeLatheProfile([
            [L.rDish - 0.04 * S, L.dishDepth - 0.02 * S],
            [L.rDish + 0.06 * S, L.dishDepth - 0.02 * S],
            [L.rDish + 0.06 * S, L.dishDepth + 0.05 * S],
            [L.rDish - 0.04 * S, L.dishDepth + 0.05 * S],
            [L.rDish - 0.04 * S, L.dishDepth - 0.02 * S]
        ], 28), matFaction);
        rimRing.rotation.x = Math.PI * 0.5;
        rimRing.position.set(0, 0, 0.16 * S);
        dishOffset.add(rimRing);

        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            const ex = Math.cos(ang) * (L.rDish * 0.86);
            const ey = Math.sin(ang) * (L.rDish * 0.86);
            makeStrutBetween(`dish_rear_rib_${k + 1}`, [Math.cos(ang) * 0.24 * S, Math.sin(ang) * 0.24 * S, 0.02 * S], [ex, ey, 0.36 * S], 0.045 * S, matRotarySteel, { parent: dishOffset, embed: 0.03 * S, radialSeg: 8 });
        }

        for (let k = 0; k < 3; k++) {
            const ang = Math.PI * 0.5 + k * (Math.PI * 2 / 3);
            const sx = Math.cos(ang) * (L.rDish * 0.62);
            const sy = Math.sin(ang) * (L.rDish * 0.62);
            makeStrutBetween(`feed_horn_strut_${k + 1}`, [sx, sy, 0.34 * S], [0, 0, L.emitterZ - 0.06 * S], 0.032 * S, matRotarySteel, { parent: dishOffset, embed: 0.025 * S, radialSeg: 8 });
        }

        const feedPod = markNamedPart(makeMesh('radar_feed_horn', makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.16 * S, 0.14 * S], [0.11 * S, 0.24 * S], [0, 0.26 * S]
        ], 16), matTrim));
        feedPod.rotation.x = Math.PI * 0.5;
        feedPod.position.set(0, 0, L.emitterZ - 0.18 * S);
        dishOffset.add(feedPod);
    } else {
        const panelPts = [
            [-0.86 * S, -0.62 * S],
            [0.86 * S, -0.62 * S],
            [1.14 * S, -0.18 * S],
            [1.14 * S, 0.24 * S],
            [0.82 * S, 0.66 * S],
            [-0.82 * S, 0.66 * S],
            [-1.14 * S, 0.24 * S],
            [-1.14 * S, -0.18 * S]
        ];
        const aesaSlab = markNamedPart(makeMesh('phased_array_slab', makeBeveledExtrude(panelPts, 0.28 * S, 0.04 * S, { cornerRadius: 0.05 * S }), matRotaryArmor));
        aesaSlab.position.set(0, 0.12 * S, 0.10 * S);
        dishOffset.add(aesaSlab);

        const aesaFrame = makeMesh('phased_array_frame', makeRecessedPanel(1.76 * S, 0.94 * S, 0.14 * S, 0.09 * S, 0.07 * S, 0.018 * S), matTrim);
        aesaFrame.position.set(0, 0.12 * S, 0.25 * S);
        dishOffset.add(aesaFrame);

        const tileGeo = makeRoundedBox(0.46 * S, 0.32 * S, 0.05 * S, 0.015 * S, 1, 2.5);
        for (let row = 0; row < 2; row++) {
            for (let col = -1; col <= 1; col++) {
                const tile = makeMesh(`aesa_emitter_tile_${row + 1}_${col + 2}`, tileGeo, matDishFace);
                tile.position.set(col * 0.52 * S, 0.12 * S + (row === 0 ? -0.19 * S : 0.19 * S), 0.28 * S);
                dishOffset.add(tile);
            }
        }
        tileGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.62 * S, 0.34 * S, 0.02 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`aesa_iff_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matFaction);
            fin.position.set(sgn * 1.16 * S, 0.14 * S, 0.18 * S);
            dishOffset.add(fin);
        }
        finGeo.dispose();

        const rearPack = makeMesh('aesa_cooling_pack', makeRoundedBox(1.12 * S, 0.66 * S, 0.26 * S, 0.05 * S, 2, 2.5), matTrim);
        rearPack.position.set(0, 0.12 * S, -0.08 * S);
        dishOffset.add(rearPack);
    }

    const corePivot = mountPivotAtLocal('core_pivot', dishOffset, [0, dishStyle === 'parabolic' ? 0 : 0.12 * S, L.emitterZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z']
    });
    markNamedPart(corePivot);

    const emitterCore = makeMesh('radar_emitter_core', makeLatheProfile([
        [0, 0], [0.10 * S, 0.02 * S], [0.09 * S, 0.08 * S], [0, 0.11 * S]
    ], 16), matEmissive, false);
    emitterCore.rotation.x = Math.PI * 0.5;
    emitterCore.position.set(0, 0, -0.02 * S);
    corePivot.add(emitterCore);

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.trunnionY + L.rDish * 0.92, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', dishOffset, [0, dishStyle === 'parabolic' ? 0 : 0.12 * S, L.emitterZ + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.bunkerW * 0.5 + 0.06 * S), bunkerBaseY + 0.55 * S, 0.35 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseMeshes, { name: 'col_radar_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_dish_assembly', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    if (auxMeshes.length > 0) {
        addAutoCollider(auxMeshes, { name: 'col_aux_relay_pod', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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