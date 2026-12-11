// Asset: glowing_red_detector_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Armored vinyl_chibi defense detector tower with stepped octagonal plinth, recessed service hatch,
// 360-degree rotary turret head, articulated glowing red sensor core, and spinning top radar crown.

export const meta = {
    id: 'glowing_red_detector_tower',
    name: 'Glowing Red Detector Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_scanner', 'defense_turret', 'night_beacon'],
    sceneTags: ['tower', 'detector', 'radar', 'sensor', 'red', 'glowing', 'turret', 'defense', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'steel_hazard', 'desert_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.3 },
        hasSideRelayAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Crimson Detector', values: { colorway: 'obsidian_crimson', accentColor: '', towerHeight: 4.4, hasSideRelayAndShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Sensor', values: { colorway: 'steel_hazard', accentColor: '', towerHeight: 3.6, hasSideRelayAndShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fortress Overlord Spire', values: { colorway: 'obsidian_crimson', accentColor: '', towerHeight: 5.4, hasSideRelayAndShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Red Alert Night Scan', values: { colorway: 'obsidian_crimson', accentColor: '#FF1E32', towerHeight: 4.7, hasSideRelayAndShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Pylon', values: { colorway: 'desert_sentinel', accentColor: '#FF3B30', towerHeight: 4.1, hasSideRelayAndShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_laser_turret', 'armored_radar_bunker', 'perimeter_sensor_pylon', 'shield_generator_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'steel_hazard', 'desert_sentinel'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 5.4, 4.4);
    const hasSideRelayAndShield = options.hasSideRelayAndShield !== undefined ? Boolean(options.hasSideRelayAndShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideRelayAndShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { armor: '#353C47', trim: '#525B69', stone: '#68707C', metal: '#B8C4D0', glow: '#FF2A3C', led: '#FF6B4A' },
        steel_hazard: { armor: '#4C5664', trim: '#2E343E', stone: '#737B86', metal: '#D4A24C', glow: '#FF3344', led: '#FF9E2C' },
        desert_sentinel: { armor: '#8A7B66', trim: '#4A4642', stone: '#7E766C', metal: '#C8B89A', glow: '#FF3B30', led: '#FF8533' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ledHex = pal.led;

    const plinthH = 0.28 * S;
    const collarH = 0.20 * S;
    const shaftH = Math.max(1.85 * S, (towerHeight - 1.95) * S);
    const shaftBaseY = plinthH + collarH - 0.03 * S;
    const pedestalH = 0.26 * S;
    const pedestalBaseY = shaftBaseY + shaftH - 0.04 * S;
    const yawPivotY = pedestalBaseY + pedestalH + 0.06 * S;

    const L = strictLayout({
        S,
        towerHeight: towerHeight * S,
        hasSideRelayAndShield: hasSideRelayAndShield ? 1 : 0,
        plinthW: 2.55 * S, plinthH, plinthD: 2.55 * S,
        collarW: 2.15 * S, collarH, collarD: 2.15 * S,
        shaftW: 1.42 * S, shaftH, shaftD: 1.42 * S, shaftTaper: 0.84,
        shaftBaseY,
        pedestalBaseY, pedestalH,
        rSlew: 0.56 * S,
        yawPivotY,
        trunnionLocalY: 0.44 * S,
        rCore: 0.25 * S,
        topRotorLocalY: 0.90 * S,
        rRotor: 0.48 * S
    });

    const matPlinth = makeMat('mat_det_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_det_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_det_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
    });
    const matMetal = makeMat('mat_det_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorMetal = makeMat('mat_det_rotor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_det_lens_glass', 'glass_clear', {
        color: '#2A1820', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matRedGlow = makeMat('mat_det_red_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matRedGlow, { pulseHz: 1.25, pulseAmpRange: [0.80, 1.30] });

    const matLed = makeMat('mat_det_status_led', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_det_plinth) matByName.mat_det_plinth.color.set(p.stone);
        if (matByName.mat_det_armor) matByName.mat_det_armor.color.set(p.armor);
        if (matByName.mat_det_trim) matByName.mat_det_trim.color.set(p.trim);
        if (matByName.mat_det_metal) matByName.mat_det_metal.color.set(p.metal);
        if (matByName.mat_det_rotor_metal) matByName.mat_det_rotor_metal.color.set(p.metal);
        if (matByName.mat_det_red_core) {
            matByName.mat_det_red_core.color.set(g);
            setDayEmissive(matByName.mat_det_red_core, g, 0.65);
            setNightEmissive(matByName.mat_det_red_core, g, 1.85);
        }
        if (matByName.mat_det_status_led) {
            matByName.mat_det_status_led.color.set(p.led);
            setDayEmissive(matByName.mat_det_status_led, p.led, 0.28);
            setNightEmissive(matByName.mat_det_status_led, p.led, 1.25);
        }
    });

    // ---- 1. Stepped Plinth & Foundation Anchors ----
    const octPts = [];
    const rPlinth = L.plinthW * 0.5;
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * rPlinth, Math.sin(a) * rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarMesh = markNamedPart(makeMesh('tower_plinth_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.08 * S, 2, 2.45, 0.94)), matTrim));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collarMesh);

    const boltGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.collarW * 0.42), L.plinthH + L.collarH + 0.01 * S, sz * (L.collarD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft & Corner Buttresses ----
    const shaftMesh = markNamedPart(makeMesh('tower_armored_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper)), matArmor));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const midBandY = L.shaftBaseY + L.shaftH * 0.54;
    const taperMid = 1 - (1 - L.shaftTaper) * 0.54;
    const midBand = makeMesh('tower_mid_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * taperMid + 0.14 * S, 0.16 * S, L.shaftD * taperMid + 0.14 * S, 0.04 * S, 2, 2.5)), matTrim);
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `shaft_buttress_${tag}`,
                [sx * (L.collarW * 0.44), L.plinthH + L.collarH - 0.02 * S, sz * (L.collarD * 0.44)],
                [sx * (L.shaftW * 0.42), L.shaftBaseY + L.shaftH * 0.48, sz * (L.shaftD * 0.42)],
                [0.10 * S, 0.075 * S], matTrim, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
            const strip = makeMesh(`shaft_corner_led_${tag}`, makeRoundedBox(0.05 * S, 0.28 * S, 0.05 * S, 0.012 * S, 1, 2.5), matLed, false);
            strip.position.set(sx * (L.shaftW * taperMid * 0.50 + 0.04 * S), midBandY, sz * (L.shaftD * taperMid * 0.50 + 0.04 * S));
            animGroup.add(strip);
        }
    }

    // ---- 3. Recessed Front Service Hatch & 512px Tactical Badge ----
    const hatchGeo = makeRecessedPanel(0.76 * S, 0.96 * S, 0.18 * S, 0.09 * S, 0.09 * S, 0.02 * S);
    const hatchMesh = markNamedPart(makeMesh('tower_front_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.025 * S, [0, -L.shaftH * 0.20, 0], animGroup);
    hatchGeo.dispose();

    const matBadge = makeCanvasDecal('mat_det_hazard_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1A1E26', primaryColor: glowHex, accentColor: '#E6EEF5' });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SCAN-01', w * 0.5, h * 0.84, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('tower_hazard_badge', hatchMesh, matBadge, [0.46 * S, 0.58 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 4. Rear Cooling Fins & Cable Conduits (Back-3/4 Polish) ----
    const finGeo = makeRoundedBox(0.86 * S, 0.065 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fy = L.shaftBaseY + L.shaftH * (0.22 + f * 0.16);
        const fTaper = 1 - (1 - L.shaftTaper) * (0.22 + f * 0.16);
        const fin = makeMesh(`tower_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, fy, -(L.shaftD * fTaper * 0.5 + 0.04 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const conduitPtsL = [
        [-0.36 * S, L.plinthH + L.collarH - 0.02 * S, -L.shaftD * 0.56],
        [-0.34 * S, L.shaftBaseY + L.shaftH * 0.45, -L.shaftD * 0.50],
        [-0.30 * S, L.pedestalBaseY + 0.06 * S, -L.shaftD * 0.42]
    ];
    const conduitPtsR = conduitPtsL.map(([x, y, z]) => [-x, y, z]);
    animGroup.add(makeMesh('tower_rear_conduit_l', makeTaperedTube(conduitPtsL, 0.042 * S, 12, 8), matMetal));
    animGroup.add(makeMesh('tower_rear_conduit_r', makeTaperedTube(conduitPtsR, 0.042 * S, 12, 8), matMetal));

    // ---- 5. Hero Asymmetric Side Power Relay & Circular Signal Gauge (Strictly Below Yaw Sweep) ----
    if (hasSideRelayAndShield) {
        const relayW = 0.44 * S, relayH = 0.78 * S, relayD = 0.52 * S;
        const relayX = L.shaftW * 0.5 + relayW * 0.44;
        const relayY = L.plinthH + L.collarH + relayH * 0.5 - 0.02 * S;
        const relayBox = markNamedPart(makeMesh('tower_side_relay_box', bakeConvexEdgeHighlight(makeRoundedBox(relayW, relayH, relayD, 0.05 * S, 2, 2.45)), matTrim));
        relayBox.position.set(relayX, relayY, -0.06 * S);
        animGroup.add(relayBox);

        const relayCap = makeMesh('tower_side_relay_cap', makeRoundedBox(relayW * 0.76, 0.09 * S, relayD * 0.76, 0.02 * S, 1, 2.5), matMetal);
        relayCap.position.set(relayX, relayY + relayH * 0.5 + 0.03 * S, -0.06 * S);
        animGroup.add(relayCap);

        const relayLed = makeMesh('tower_side_relay_led', new THREE.SphereGeometry(0.055 * S, 10, 8), matRedGlow, false);
        relayLed.position.set(relayX, relayY + relayH * 0.5 + 0.10 * S, -0.06 * S);
        animGroup.add(relayLed);

        const relayPipe = makeTaperedTube([
            [relayX - relayW * 0.30, relayY + relayH * 0.35, -0.06 * S],
            [relayX - relayW * 0.40, relayY + relayH * 0.65, -0.06 * S],
            [L.shaftW * 0.42, relayY + relayH * 0.68, -0.06 * S]
        ], 0.048 * S, 10, 8);
        animGroup.add(makeMesh('tower_relay_conduit', relayPipe, matMetal));

        const dialGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S], [0.11 * S, 0.065 * S], [0, 0.065 * S]], 14);
        dialGeo.rotateX(Math.PI * 0.5);
        const dialMesh = makeMesh('tower_relay_dial', dialGeo, matMetal);
        dialMesh.position.set(relayX, relayY + 0.12 * S, -0.06 * S + relayD * 0.5 + 0.01 * S);
        animGroup.add(dialMesh);
        dialGeo.dispose();

        const matGauge = makeCanvasDecal('mat_det_signal_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('tower_relay_gauge_face', dialMesh, matGauge, [0.18 * S, 0.18 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // ---- 6. Upper Slew-Ring Pedestal ----
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.24, 0], [L.rSlew * 1.24, 0.09 * S],
        [L.rSlew * 1.06, 0.14 * S], [L.rSlew * 1.06, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestalMesh = markNamedPart(makeMesh('tower_slew_pedestal', pedGeo, matTrim));
    pedestalMesh.position.set(0, L.pedestalBaseY, 0);
    animGroup.add(pedestalMesh);
    pedGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 0.96, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const slewRingMesh = makeMesh('tower_slew_ring', slewRingGeo, matMetal);
    slewRingMesh.position.set(0, L.pedestalBaseY + L.pedestalH - 0.01 * S, 0);
    animGroup.add(slewRingMesh);
    slewRingGeo.dispose();

    // ---- 7. Rotary Turret Head (360-Degree Yaw Pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckMesh = markNamedPart(makeMesh('turret_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.20 * S, 1.18 * S, 0.06 * S, 2, 2.45)), matArmor));
    deckMesh.position.set(0, 0.10 * S, -0.02 * S);
    turretYaw.add(deckMesh);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.46 * S, 0.72 * S, 0.04 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.44 * S, 0.36 * S, 0.04 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const counterWeight = markNamedPart(makeMesh('turret_rear_powerpack', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.46 * S, 0.42 * S, 0.06 * S, 2, 2.45)), matArmor));
    counterWeight.position.set(0, 0.38 * S, -0.46 * S);
    turretYaw.add(counterWeight);

    const rearGlowBar = makeMesh('turret_rear_status_bar', makeRoundedBox(0.56 * S, 0.08 * S, 0.05 * S, 0.015 * S, 1, 2.5), matRedGlow, false);
    rearGlowBar.position.set(0, 0.44 * S, -0.68 * S);
    turretYaw.add(rearGlowBar);

    const turretRoof = markNamedPart(makeMesh('turret_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.16 * S, 0.96 * S, 0.05 * S, 2, 2.45, 0.90)), matArmor));
    turretRoof.position.set(0, 0.68 * S, -0.08 * S);
    turretYaw.add(turretRoof);

    if (hasSideRelayAndShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.52 * S, 0.78 * S, 0.03 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`turret_cheek_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor);
            shield.position.set(sgn * 0.58 * S, 0.38 * S, 0.06 * S);
            shield.rotation.z = -sgn * 0.12;
            turretYaw.add(shield);
            makeStrutBetween(`turret_shield_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.44 * S, 0.36 * S, 0.06 * S], [sgn * 0.56 * S, 0.38 * S, 0.06 * S], 0.035 * S, matMetal, { parent: turretYaw, embed: 0.02 * S });
        }
        shieldGeo.dispose();
    }

    // ---- 8. Pitching Detector Head & Glowing Red Core (`barrel_pitch_pivot` -> `core_pivot`) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.08 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 14] }
    }));

    const headHousing = markNamedPart(makeMesh('detector_head_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.48 * S, 0.58 * S, 0.07 * S, 2, 2.4)), matArmor));
    headHousing.position.set(0, 0, 0.04 * S);
    barrelPitch.add(headHousing);

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.045 * S, 10, 20);
    const bezelMesh = makeMesh('detector_lens_bezel', bezelGeo, matMetal);
    bezelMesh.position.set(0, 0, 0.32 * S);
    barrelPitch.add(bezelMesh);
    bezelGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.07 * S, 0.16 * S, 0.018 * S, 1, 2.5));
    for (let p = 0; p < 4; p++) {
        const ang = p * Math.PI * 0.5 + Math.PI * 0.25;
        const petal = makeMesh(`detector_focus_petal_${p + 1}`, petalGeo, matTrim);
        petal.position.set(Math.cos(ang) * (L.rCore * 1.18), Math.sin(ang) * (L.rCore * 1.18), 0.36 * S);
        petal.rotation.z = ang + Math.PI * 0.5;
        barrelPitch.add(petal);
    }
    petalGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, 0, 0.28 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));

    const redCoreOrb = markNamedPart(makeMesh('detector_glowing_red_orb', new THREE.SphereGeometry(L.rCore * 0.86, 16, 12), matRedGlow, false));
    redCoreOrb.scale.set(1, 1, 0.72);
    corePivot.add(redCoreOrb);

    const irisGeo = new THREE.TorusGeometry(L.rCore * 0.94, 0.022 * S, 8, 20);
    const irisRing = makeMesh('detector_red_iris_ring', irisGeo, matRedGlow, false);
    irisRing.position.set(0, 0, 0.09 * S);
    corePivot.add(irisRing);
    irisGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rCore * 1.06, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
    domeGeo.rotateX(Math.PI * 0.5);
    const lensDome = makeMesh('detector_armored_lens_dome', domeGeo, matGlass, false);
    lensDome.position.set(0, 0, 0.03 * S);
    corePivot.add(lensDome);
    domeGeo.dispose();

    const emitterBar = makeMesh('detector_laser_emitter', makeRoundedBox(0.32 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5), matTrim);
    emitterBar.position.set(0, -0.26 * S, 0.26 * S);
    barrelPitch.add(emitterBar);

    const emitterTip = makeMesh('detector_emitter_glow', makeRoundedBox(0.18 * S, 0.035 * S, 0.04 * S, 0.008 * S, 1, 2.5), matRedGlow, false);
    emitterTip.position.set(0, -0.26 * S, 0.37 * S);
    barrelPitch.add(emitterTip);

    // ---- 9. Spinning Top Radar Scanner Crown (`rotor_pivot` with radial_y AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.topRotorLocalY, -0.08 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([[0, -0.14 * S], [0.16 * S, -0.14 * S], [0.16 * S, 0.14 * S], [0.10 * S, 0.22 * S], [0, 0.22 * S]], 14);
    rotorPivot.add(markNamedPart(makeMesh('radar_rotor_hub', rotorHubGeo, matRotorMetal)));
    rotorHubGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.032 * S, 8, 22);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('radar_scanner_ring', rotorRingGeo, matRotorMetal));
    rotorRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 1.92, 0.10 * S, 0.06 * S, 0.018 * S, 1, 2.5));
    rotorPivot.add(makeMesh('radar_crossbar', vaneGeo, matRotorMetal));
    vaneGeo.dispose();

    const finBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.34 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const blade = makeMesh(`radar_wing_fin_${sgn > 0 ? 'l' : 'r'}`, finBladeGeo, matArmor);
        blade.position.set(sgn * L.rRotor, 0.06 * S, 0);
        blade.rotation.z = -sgn * 0.18;
        rotorPivot.add(blade);
    }
    finBladeGeo.dispose();

    const topBeacon = markNamedPart(makeMesh('radar_top_red_beacon', new THREE.SphereGeometry(0.11 * S, 12, 10), matRedGlow, false));
    topBeacon.position.set(0, 0.28 * S, 0);
    rotorPivot.add(topBeacon);

    // ---- 10. Hardware Interface Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', barrelPitch, [0, 0, 0.50 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYaw, [0, L.topRotorLocalY + 0.42 * S, -0.08 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh, pedestalMesh], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}