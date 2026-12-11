// Asset: space_base_radar_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Tapered orbital tower, 360-deg slew gear yaw, hydraulic-pitched parabolic dish, aux telemetry array

export const meta = {
    id: 'space_base_radar_tower',
    name: 'Space Base Radar Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports', 'night_beacon'],
    sceneTags: ['radar', 'tower', 'space', 'sci_fi', 'comm', 'dish', 'outpost', 'machinery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mars_outpost', 'deep_space_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        dishDiameter: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.2 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Relay', values: { colorway: 'orbital_white', accentColor: '', towerHeight: 3.2, dishDiameter: 2.1, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Dish', values: { colorway: 'orbital_white', accentColor: '', towerHeight: 2.6, dishDiameter: 1.6, hasAuxArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Range Mars Array', values: { colorway: 'mars_outpost', accentColor: '', towerHeight: 4.0, dishDiameter: 2.6, hasAuxArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Beacon', values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', towerHeight: 3.4, dishDiameter: 2.1, hasAuxArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Mars Dish Solo', values: { colorway: 'mars_outpost', accentColor: '#FF9E2C', towerHeight: 3.0, dishDiameter: 2.4, hasAuxArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_base_power_core', 'space_base_comms_relay', 'space_base_landing_pad', 'space_base_solar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mars_outpost', 'deep_space_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.6, 4.0, 3.2);
    const dishDiameter = clamp(options.dishDiameter, 1.6, 2.6, 2.1);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, dishDiameter, hasAuxArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E8EDF2', frame: '#3A424E', steel: '#B8C4D0', trim: '#E07A2F', base: '#4C535E', glow: '#00E5FF' },
        mars_outpost: { hull: '#D88656', frame: '#39363A', steel: '#C8B9A6', trim: '#D4A24C', base: '#5A4A42', glow: '#00E5FF' },
        deep_space_navy: { hull: '#384B66', frame: '#262E3B', steel: '#B6C4D4', trim: '#E69F32', base: '#343A44', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const collarH = 0.24 * S;
    const shaftBotY = plinthH + collarH - 0.04 * S;
    const shaftH = Math.max(1.45 * S, (towerHeight - 1.15) * S);
    const shaftTopY = shaftBotY + shaftH;
    const deckH = 0.20 * S;
    const deckY = shaftTopY + deckH * 0.5 - 0.02 * S;
    const yawPivotY = shaftTopY + deckH + 0.08 * S;
    const rDish = dishDiameter * 0.5 * S;
    const dishDepth = rDish * 0.34;
    const trunnionLocalY = Math.max(0.68 * S, rDish * 0.56);

    const L = strictLayout({
        S,
        hasAuxArray,
        plinthW: 2.30 * S,
        plinthH,
        plinthD: 2.30 * S,
        collarW: 1.72 * S,
        collarH,
        collarD: 1.72 * S,
        shaftW: 1.18 * S,
        shaftD: 1.18 * S,
        shaftTaper: 0.82,
        shaftBotY,
        shaftH,
        shaftTopY,
        deckW: 1.62 * S,
        deckH,
        deckD: 1.62 * S,
        deckY,
        yawPivotY,
        rSlew: 0.58 * S,
        rHub: 0.50 * S,
        yokeHalfW: 0.42 * S,
        trunnionLocalY,
        rDish,
        dishDepth,
        feedZ: dishDepth + rDish * 0.54,
        rFeed: 0.14 * S,
        portY: plinthH + collarH * 0.55,
        portX: 0.94 * S,
        rGauge: 0.13 * S
    });

    const matBase = makeMat('mat_radar_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.03 });
    const matHull = makeMat('mat_radar_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.14,
        aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_radar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_radar_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFanMetal = makeMat('mat_radar_fan', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_hull) matByName.mat_radar_hull.color.set(p.hull);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.hull);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_steel) matByName.mat_radar_steel.color.set(p.steel);
        if (matByName.mat_radar_rotor) matByName.mat_radar_rotor.color.set(p.steel);
        if (matByName.mat_radar_fan) matByName.mat_radar_fan.color.set(p.steel);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.28);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    const evalShaftHalfAtY = (y) => {
        const t = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };

    // --- 1. Static Plinth, Outriggers & Tapered Tower Core ---
    const plinth = markNamedPart(makeMesh('radar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseCollar = markNamedPart(makeMesh('radar_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.5)), matFrame));
    baseCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(baseCollar);

    const towerShaft = markNamedPart(makeMesh('radar_tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, 2.45, L.shaftTaper), matHull));
    towerShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    const strutTopY = L.shaftBotY + L.shaftH * 0.34;
    const strutTopHalf = evalShaftHalfAtY(strutTopY);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.37);
            const fz = sz * (L.plinthD * 0.37);
            const foot = makeMesh(`radar_foot_${tag}`, footGeo, matFrame);
            foot.position.set(fx, L.plinthH + 0.05 * S, fz);
            const bolt = makeMesh(`radar_foot_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(fx + sx * 0.06 * S, L.plinthH + 0.13 * S, fz + sz * 0.06 * S);
            animGroup.add(foot, bolt);
            makeStrutBetween(
                `radar_buttress_${tag}`,
                [fx, L.plinthH + 0.10 * S, fz],
                [sx * (strutTopHalf - 0.04 * S), strutTopY, sz * (strutTopHalf - 0.04 * S)],
                [0.068 * S, 0.056 * S],
                matSteel,
                { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    for (const [ci, frac] of [[1, 0.36], [2, 0.72]]) {
        const cy = L.shaftBotY + L.shaftH * frac;
        const cw = evalShaftHalfAtY(cy) * 2 + 0.12 * S;
        const band = makeMesh(`radar_collar_band_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(cw, 0.12 * S, cw, 0.025 * S, 2, 2.5)), ci === 1 ? matTrim : matFrame);
        band.position.set(0, cy, 0);
        animGroup.add(band);
    }

    // Front recessed maintenance hatch (proud of tapered shaft wall)
    const hatchH = 0.88 * S;
    const hatchBotY = L.shaftBotY + 0.14 * S;
    const hatchY = hatchBotY + hatchH * 0.5;
    const zWallAtHatch = evalShaftHalfAtY(hatchBotY);
    const hatchD = 0.16 * S;
    const hatchMesh = markNamedPart(makeMesh('radar_service_hatch', makeRecessedPanel(0.64 * S, hatchH, hatchD, 0.065 * S, 0.075 * S, 0.016 * S), matFrame));
    hatchMesh.position.set(0, hatchY, zWallAtHatch + 0.05 * S);
    animGroup.add(hatchMesh);

    const matHatchDecal = makeCanvasDecal('mat_radar_hatch_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#0D141D';
        ctx2d.fillRect(54, 66, w - 108, 175);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 152, 62, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 152);
        ctx2d.lineTo(w * 0.5 + 48, 114);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SAT-04 RELAY', w * 0.5, 305, w - 96);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? pal.trim : '#222A35';
            ctx2d.fillRect(54 + i * 68, h - 110, 68, 48);
        }
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('radar_hatch_decal', hatchMesh, matHatchDecal, [0.46 * S, 0.68 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    // Rear power conduit trunk & radiator cooling fins (back_34 detail)
    const rearHalfLow = evalShaftHalfAtY(L.shaftBotY + 0.15 * S);
    const rearHalfHigh = evalShaftHalfAtY(L.shaftTopY - 0.18 * S);
    for (const sx of [-1, 1]) {
        const conduitPts = [
            [sx * 0.22 * S, L.plinthH + 0.06 * S, -(rearHalfLow + 0.14 * S)],
            [sx * 0.22 * S, L.shaftBotY + 0.20 * S, -(rearHalfLow + 0.09 * S)],
            [sx * 0.20 * S, L.shaftTopY - 0.22 * S, -(rearHalfHigh + 0.09 * S)],
            [sx * 0.20 * S, L.deckY, -(rearHalfHigh - 0.06 * S)]
        ];
        const conduit = makeMesh(`radar_rear_conduit_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(conduitPts, 0.042 * S, 14, 8), matSteel);
        animGroup.add(conduit);
    }

    const finGeo = makeRoundedBox(0.68 * S, 0.045 * S, 0.11 * S, 0.010 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fy = L.shaftBotY + L.shaftH * (0.44 + f * 0.09);
        const fz = -(evalShaftHalfAtY(fy) + 0.045 * S);
        const fin = makeMesh(`radar_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, fy, fz);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side flanged pipe ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0.09 * S, 0], [0.165 * S, 0], [0.165 * S, 0.04 * S],
        [0.125 * S, 0.04 * S], [0.125 * S, 0.18 * S], [0.09 * S, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.collarW * 0.5 - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Upper gallery deck (strictly below yawPivotY)
    const galleryDeck = markNamedPart(makeMesh('radar_gallery_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45)), matFrame));
    galleryDeck.position.set(0, L.deckY, 0);
    animGroup.add(galleryDeck);

    const deckTrim = makeMesh('radar_deck_trim', makeRoundedBox(L.deckW + 0.06 * S, 0.055 * S, L.deckD + 0.06 * S, 0.018 * S, 2, 2.5), matTrim);
    deckTrim.position.set(0, L.deckY + 0.04 * S, 0);
    animGroup.add(deckTrim);

    const topShaftHalf = evalShaftHalfAtY(L.shaftTopY - 0.24 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `radar_deck_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (topShaftHalf - 0.03 * S), L.shaftTopY - 0.34 * S, sz * (topShaftHalf - 0.03 * S)],
                [sx * (L.deckW * 0.42), L.deckY - L.deckH * 0.35, sz * (L.deckD * 0.42)],
                0.042 * S,
                matSteel,
                { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // Optional asymmetric auxiliary telemetry pod & spinning cooling fan (strictly below yaw sweep)
    if (L.hasAuxArray) {
        const podY = L.shaftBotY + L.shaftH * 0.54;
        const shaftXAtPod = evalShaftHalfAtY(podY);
        const podX = -(shaftXAtPod + 0.34 * S);
        const auxPod = markNamedPart(makeMesh('radar_aux_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.62 * S, 0.54 * S, 0.045 * S, 2, 2.5)), matHull));
        auxPod.position.set(podX, podY, 0.04 * S);
        animGroup.add(auxPod);

        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`radar_aux_mount_${dz > 0 ? 'f' : 'b'}`, [-(shaftXAtPod - 0.04 * S), podY, 0.04 * S + dz], [podX + 0.18 * S, podY, 0.04 * S + dz], 0.042 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
        }

        // Circular signal gauge on front of aux pod
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 1.08, 0], [L.rGauge * 1.08, 0.055 * S], [L.rGauge * 0.94, 0.062 * S], [0, 0.062 * S]
        ], 16);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = makeMesh('radar_aux_gauge_bezel', gaugeHousingGeo, matFrame);
        gaugeHousing.position.set(podX, podY + 0.10 * S, 0.04 * S + 0.255 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_radar_aux_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141B24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
            ctx2d.fillStyle = pal.trim;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('radar_aux_gauge_face', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        // Spinning side cooling fan (rotor_pivot on -X face of aux pod)
        const fanShroudGeo = new THREE.TorusGeometry(0.145 * S, 0.022 * S, 8, 16);
        fanShroudGeo.rotateY(Math.PI * 0.5);
        const fanShroud = makeMesh('radar_aux_fan_shroud', fanShroudGeo, matFrame);
        fanShroud.position.set(podX - 0.23 * S, podY - 0.06 * S, 0.04 * S);
        animGroup.add(fanShroud);
        fanShroudGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [podX - 0.24 * S, podY - 0.06 * S, 0.04 * S], {
            role: 'cooling_fan', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fanHubGeo = makeLatheProfile([[0, -0.025 * S], [0.042 * S, -0.025 * S], [0.042 * S, 0.025 * S], [0, 0.025 * S]], 10);
        fanHubGeo.rotateZ(Math.PI * 0.5);
        rotorPivot.add(makeMesh('radar_aux_fan_hub', fanHubGeo, matFrame));
        fanHubGeo.dispose();

        const bladeGeo = makeRoundedBox(0.016 * S, 0.115 * S, 0.045 * S, 0.005 * S, 1, 2.5);
        for (let b = 0; b < 4; b++) {
            const ang = (b / 4) * Math.PI * 2;
            const blade = makeMesh(`radar_aux_fan_blade_${b + 1}`, bladeGeo, matFanMetal);
            blade.position.set(0, Math.cos(ang) * 0.072 * S, Math.sin(ang) * 0.072 * S);
            blade.rotation.set(ang, 0.28, 0);
            rotorPivot.add(blade);
        }
        bladeGeo.dispose();

        // Low-clearance side telemetry LED strip
        const ledBar = makeMesh('radar_aux_led_bar', makeRoundedBox(0.24 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        ledBar.position.set(podX, podY - 0.16 * S, 0.04 * S + 0.265 * S);
        animGroup.add(ledBar);
    }

    // --- 2. Rotary Slew Ring & Yaw Turntable (turret_yaw_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.89, 0.46), 0.13 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matRotorMetal));
    slewGear.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rHub * 1.04, 0.02 * S], [L.rHub * 1.04, 0.16 * S],
        [L.rHub * 0.94, 0.24 * S], [0, 0.24 * S]
    ], 20);
    const turntable = markNamedPart(makeMesh('radar_turntable_drum', turntableGeo, matFrame));
    turretYawPivot.add(turntable);
    turntableGeo.dispose();

    // Rear counterweight transceiver pod + aviation strobe on turret_yaw_pivot
    const counterweight = markNamedPart(makeMesh('radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.36 * S, 0.44 * S, 0.045 * S, 2, 2.5)), matHull));
    counterweight.position.set(0, 0.36 * S, -0.34 * S);
    turretYawPivot.add(counterweight);

    const cwTrim = makeMesh('radar_counterweight_trim', makeRoundedBox(0.78 * S, 0.07 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTrim);
    cwTrim.position.set(0, 0.48 * S, -0.36 * S);
    turretYawPivot.add(cwTrim);

    const strobeMast = makeMesh('radar_strobe_mast', makeTaperedTube([[0.22 * S, 0.50 * S, -0.44 * S], [0.22 * S, 0.92 * S, -0.44 * S]], [0.024 * S, 0.014 * S], 6, 8), matSteel);
    const strobeBulb = makeMesh('radar_strobe_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    strobeBulb.position.set(0.22 * S, 0.96 * S, -0.44 * S);
    turretYawPivot.add(strobeMast, strobeBulb);

    // Twin trunnion yoke arms rising to dish_pitch_pivot
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.trunnionLocalY - 0.08 * S, 0.30 * S, 0.03 * S, 2, 2.5));
    const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.09 * S, 0.085 * S], [0, 0.085 * S]], 14);
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matFrame);
        yoke.position.set(sgn * L.yokeHalfW, 0.14 * S + (L.trunnionLocalY - 0.08 * S) * 0.5, 0.08 * S);
        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.065 * S), L.trunnionLocalY, 0.08 * S);
        turretYawPivot.add(yoke, cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    // --- 3. Articulated Parabolic Radar Dish (dish_pitch_pivot) ---
    const dishPitchPivot = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.08 * S], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 15] }
    }));
    const dishHost = makeOffsetGroup(dishPitchPivot, 'dish_pitch_offset', { rot: [-0.42, 0, 0], pos: [0, 0, 0] });

    const dishCradle = markNamedPart(makeMesh('radar_dish_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.72, 0.34 * S, 0.32 * S, 0.04 * S, 2, 2.5)), matFrame));
    dishCradle.position.set(0, 0, -0.02 * S);
    dishHost.add(dishCradle);

    // Watertight double-walled parabolic dish (+Z concave face)
    const dishPairs = [[0, 0.04 * S]];
    const dishSteps = 8;
    const shellThick = 0.065 * S;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const rr = u * L.rDish;
        const yy = 0.04 * S + u * u * L.dishDepth;
        dishPairs.push([rr, yy]);
    }
    dishPairs.push([L.rDish, 0.04 * S + L.dishDepth + shellThick * 0.9]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const rr = u * (L.rDish - 0.05 * S);
        const yy = 0.04 * S + shellThick + u * u * L.dishDepth;
        dishPairs.push([rr, yy]);
    }
    dishPairs.push([0, 0.04 * S + shellThick]);

    const dishGeo = makeLatheProfile(dishPairs, 28, null, 38);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0, 0.05 * S);
    dishHost.add(dishMesh);
    dishGeo.dispose();

    // Accent outer rim torus framing the dish
    const rimGeo = new THREE.TorusGeometry(L.rDish, 0.042 * S, 10, 28);
    const dishRim = markNamedPart(makeMesh('radar_dish_rim', rimGeo, matTrim));
    dishRim.position.set(0, 0, 0.05 * S + 0.04 * S + L.dishDepth + shellThick * 0.45);
    dishHost.add(dishRim);
    rimGeo.dispose();

    // 6 radial rear stiffening ribs on the dish back
    const ribGeo = makeRoundedBox(0.065 * S, L.rDish * 0.78, 0.09 * S, 0.015 * S, 1, 2.5);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const rib = makeMesh(`radar_dish_rib_${r + 1}`, ribGeo, matSteel);
        rib.position.set(Math.cos(ang) * L.rDish * 0.42, Math.sin(ang) * L.rDish * 0.42, 0.08 * S + L.dishDepth * 0.22);
        rib.rotation.set(0, 0, ang - Math.PI * 0.5);
        dishHost.add(rib);
    }
    ribGeo.dispose();

    // Center hub cap + circular aerospace radar emblem decal
    const centerCapGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.08 * S], [0.20 * S, 0.11 * S], [0, 0.11 * S]], 16);
    centerCapGeo.rotateX(Math.PI * 0.5);
    const centerCap = makeMesh('radar_dish_center_cap', centerCapGeo, matFrame);
    centerCap.position.set(0, 0, 0.09 * S + shellThick);
    dishHost.add(centerCap);
    centerCapGeo.dispose();

    const matDishLogo = makeCanvasDecal('mat_radar_dish_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2532';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });
    mountSurfaceDecal('radar_dish_emblem', centerCap, matDishLogo, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: dishHost });

    // Suspended receiver feedhorn & quadrupod struts
    const feedBodyGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rFeed * 0.72, -0.14 * S], [L.rFeed, -0.04 * S],
        [L.rFeed, 0.08 * S], [L.rFeed * 0.62, 0.16 * S], [0, 0.16 * S]
    ], 16);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedPod = markNamedPart(makeMesh('radar_feedhorn_pod', feedBodyGeo, matFrame));
    feedPod.position.set(0, 0, 0.09 * S + L.feedZ);
    dishHost.add(feedPod);
    feedBodyGeo.dispose();

    const feedGlowRingGeo = new THREE.TorusGeometry(L.rFeed * 0.96, 0.022 * S, 8, 18);
    const feedGlowRing = makeMesh('radar_feed_glow_ring', feedGlowRingGeo, matGlow, false);
    feedGlowRing.position.set(0, 0, 0.09 * S + L.feedZ + 0.03 * S);
    dishHost.add(feedGlowRing);
    feedGlowRingGeo.dispose();

    const feedLens = makeMesh('radar_feed_lens', new THREE.SphereGeometry(L.rFeed * 0.58, 12, 8), matGlass, false);
    feedLens.position.set(0, 0, 0.09 * S + L.feedZ + 0.14 * S);
    dishHost.add(feedLens);

    const feedSpire = makeMesh('radar_feed_spire', makeTaperedTube([[0, 0, 0.09 * S + L.feedZ + 0.16 * S], [0, 0, 0.09 * S + L.feedZ + 0.42 * S]], [0.018 * S, 0.006 * S], 6, 8), matChrome);
    dishHost.add(feedSpire);

    const strutAnchorR = L.rDish * 0.66;
    const strutAnchorZ = 0.09 * S + shellThick + 0.66 * 0.66 * L.dishDepth;
    for (let q = 0; q < 4; q++) {
        const ang = Math.PI * 0.25 + (q / 4) * Math.PI * 2;
        makeStrutBetween(
            `radar_feed_strut_${q + 1}`,
            [Math.cos(ang) * strutAnchorR, Math.sin(ang) * strutAnchorR, strutAnchorZ],
            [Math.cos(ang) * (L.rFeed * 0.65), Math.sin(ang) * (L.rFeed * 0.65), 0.09 * S + L.feedZ - 0.04 * S],
            [0.024 * S, 0.018 * S],
            matSteel,
            { parent: dishHost, embed: 0.025 * S }
        );
    }

    // Coupled hydraulic pitch actuator between yaw deck and dish cradle
    buildTelescopingPiston(
        'radar_pitch_actuator',
        turretYawPivot,
        [0, 0.24 * S, -0.22 * S],
        dishHost,
        [0, -0.16 * S, -0.12 * S],
        [0.046 * S, 0.028 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.025 * S, maxStrokeRatio: 1.55 }
    );

    // --- 4. Sockets & Colliders ---
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishHost, [0, 0, 0.09 * S + L.feedZ + 0.44 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, baseCollar, towerShaft, galleryDeck], { name: 'col_radar_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, counterweight], { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([dishCradle, dishMesh, feedPod], { name: 'col_radar_dish', type: 'box', parentNode: dishHost, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}