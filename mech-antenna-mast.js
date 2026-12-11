// Asset: mech_antenna_mast | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_antenna_mast',
    name: 'Mech Antenna Mast',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'comms_radar'],
    sceneTags: ['mech', 'antenna', 'mast', 'radar', 'comms', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ace_white', options: ['ace_white', 'tactical_olive', 'hazard_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        antennaCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasAuxPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ace Mech Comm Mast', values: { colorway: 'ace_white', accentColor: '', mastHeight: 2.6, antennaCount: 3, hasAuxPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Relay', values: { colorway: 'tactical_olive', accentColor: '', mastHeight: 2.0, antennaCount: 2, hasAuxPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titan Array', values: { colorway: 'hazard_titan', accentColor: '', mastHeight: 3.4, antennaCount: 4, hasAuxPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Uplink', values: { colorway: 'ace_white', accentColor: '#00E5FF', mastHeight: 2.8, antennaCount: 3, hasAuxPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Blade Scout Mast', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', mastHeight: 2.4, antennaCount: 4, hasAuxPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_shoulder_radar_pod', 'mech_hangar_power_pylon', 'mech_tactical_relay_drone', 'mech_cooling_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ace_white', 'tactical_olive', 'hazard_titan'], 'ace_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 2.0, 3.4, 2.6);
    const antennaCount = clampInt(options.antennaCount, 2, 4, 3);
    const hasAuxPod = options.hasAuxPod !== undefined ? Boolean(options.hasAuxPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, antennaCount, hasAuxPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ace_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', trim: '#2F6FD6', rubber: '#232830', glow: '#00E5FF' },
        tactical_olive: { armor: '#53624E', frame: '#32383D', metal: '#A5B0BA', trim: '#D4A24C', rubber: '#1F2429', glow: '#FF9E2C' },
        hazard_titan: { armor: '#D68B28', frame: '#2E333B', metal: '#C2CCD6', trim: '#C93B4B', rubber: '#1E2228', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ace_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = mastHeight * S;
    const baseH = 0.24 * S;
    const lowerBoxH = 0.54 * S;
    const yawY = Math.max(1.38 * S, totalH * 0.62);
    const colH = yawY - (baseH + lowerBoxH) + 0.08 * S;

    const L = strictLayout({
        S,
        totalH,
        baseW: 1.08 * S,
        baseH,
        baseD: 0.96 * S,
        lowerBoxW: 0.72 * S,
        lowerBoxH,
        lowerBoxD: 0.64 * S,
        colH,
        colY: baseH + lowerBoxH + colH * 0.5 - 0.04 * S,
        yawY,
        turretW: 0.56 * S,
        turretH: 0.34 * S,
        turretD: 0.62 * S,
        rSlew: 0.23 * S,
        rDish: 0.34 * S,
        bladeLen: Math.max(0.62 * S, totalH - yawY - 0.26 * S),
        antennaCount,
        hasAuxPod
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_mast_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matArmorSpin = makeMat('mat_mast_armor_spin', 'primary_surface', {
        color: pal.armor, roughness: 0.40, metalness: 0.20, hdrMetalness: 0.50, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mast_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
    });
    const matMetal = makeMat('mat_mast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_mast_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.46, metalness: 0.16, hdrMetalness: 0.40
    });
    const matRubber = makeMat('mat_mast_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mast_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_mast_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ace_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mast_armor) matByName.mat_mast_armor.color.set(p.armor);
        if (matByName.mat_mast_armor_spin) matByName.mat_mast_armor_spin.color.set(p.armor);
        if (matByName.mat_mast_frame) matByName.mat_mast_frame.color.set(p.frame);
        if (matByName.mat_mast_metal) matByName.mat_mast_metal.color.set(p.metal);
        if (matByName.mat_mast_trim) matByName.mat_mast_trim.color.set(p.trim);
        if (matByName.mat_mast_rubber) matByName.mat_mast_rubber.color.set(p.rubber);
        if (matByName.mat_mast_glow) {
            matByName.mat_mast_glow.color.set(g);
            setDayEmissive(matByName.mat_mast_glow, g, 0.32);
            setNightEmissive(matByName.mat_mast_glow, g, 1.65);
        }
        if (matByName.mat_mast_screen) {
            setDayEmissive(matByName.mat_mast_screen, g, 0.28);
            setNightEmissive(matByName.mat_mast_screen, g, 1.25);
        }
        if (matByName.mat_mast_dial) {
            setDayEmissive(matByName.mat_mast_dial, g, 0.22);
            setNightEmissive(matByName.mat_mast_dial, g, 1.15);
        }
    });

    const baseGroup = makeGroup('mast_base_assembly');
    animGroup.add(baseGroup);

    const rubberPad = makeMesh('mast_rubber_pad', makeRoundedBox(L.baseW + 0.04 * S, 0.05 * S, L.baseD + 0.04 * S, 0.015 * S, 2, smoothVal), matRubber);
    rubberPad.position.set(0, 0.025 * S, 0);
    baseGroup.add(rubberPad);

    const anchorBase = markNamedPart(makeMesh('mast_anchor_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH - 0.04 * S, L.baseD, 0.032 * S, 2, smoothVal, 0.92)), matFrame));
    anchorBase.position.set(0, 0.04 * S + (L.baseH - 0.04 * S) * 0.5, 0);
    baseGroup.add(anchorBase);

    const boltGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.036 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mast_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.39), L.baseH - 0.01 * S, sz * (L.baseD * 0.38));
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const lowerHousing = markNamedPart(makeMesh('mast_lower_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.lowerBoxW, L.lowerBoxH, L.lowerBoxD, 0.035 * S, 2, smoothVal, 0.94)), matArmor));
    lowerHousing.position.set(0, L.baseH + L.lowerBoxH * 0.5 - 0.015 * S, 0);
    baseGroup.add(lowerHousing);

    const trimBelt = makeMesh('mast_lower_trim_belt', makeRoundedBox(L.lowerBoxW + 0.028 * S, 0.08 * S, L.lowerBoxD + 0.028 * S, 0.018 * S, 2, smoothVal), matTrim);
    trimBelt.position.set(0, L.baseH + L.lowerBoxH * 0.16, 0);
    baseGroup.add(trimBelt);

    const frontBay = makeMesh('mast_telemetry_bay', makeRecessedPanel(0.42 * S, 0.28 * S, 0.06 * S, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' }), matFrame);
    frontBay.position.set(0, L.baseH + L.lowerBoxH * 0.60, L.lowerBoxD * 0.5 + 0.014 * S);
    baseGroup.add(frontBay);

    const matScreen = makeCanvasDecal('mat_mast_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LINK-09 ACTIVE', 34, 68, w - 68);
        for (let b = 0; b < 7; b++) {
            const bh = 28 + ((b * 23 + 17) % 66);
            ctx2d.fillStyle = b > 4 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(36 + b * 62, h - 42 - bh, 42, bh);
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(34, 104);
        ctx2d.lineTo(w - 34, 104);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('mast_telemetry_screen', frontBay, matScreen, [0.33 * S, 0.19 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const bayGlass = makeMesh('mast_telemetry_glass', makeRoundedBox(0.34 * S, 0.20 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false);
    bayGlass.position.set(0, L.baseH + L.lowerBoxH * 0.60, L.lowerBoxD * 0.5 + 0.036 * S);
    baseGroup.add(bayGlass);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.08 * S, 0.035 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`mast_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.lowerBoxW * 0.5 - 0.015 * S), L.baseH + L.lowerBoxH * 0.36, 0);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const rearVentGeo = makeRoundedBox(0.46 * S, 0.034 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`mast_rear_louver_${i + 1}`, rearVentGeo, matFrame);
        louver.position.set(0, L.baseH + 0.14 * S + i * 0.095 * S, -L.lowerBoxD * 0.5 - 0.012 * S);
        baseGroup.add(louver);
    }
    rearVentGeo.dispose();

    const dialBezelGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.088 * S, 0.038 * S], [0, 0.038 * S]], 16);
    const dialBezel = makeMesh('mast_rear_dial_bezel', dialBezelGeo, matMetal);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0.24 * S, L.baseH + L.lowerBoxH * 0.68, -L.lowerBoxD * 0.5 - 0.008 * S);
    baseGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_mast_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('mast_signal_dial', dialBezel, matDial, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    if (L.hasAuxPod) {
        const auxPod = markNamedPart(makeMesh('mast_aux_transceiver_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.30 * S, 0.28 * S, 0.025 * S, 2, smoothVal)), matArmor));
        auxPod.position.set(-(L.lowerBoxW * 0.5 + 0.095 * S), L.baseH + L.lowerBoxH * 0.62, 0.04 * S);
        baseGroup.add(auxPod);

        const auxStrap = makeMesh('mast_aux_pod_brace', makeRoundedBox(0.10 * S, 0.16 * S, 0.18 * S, 0.014 * S, 1, 2.5), matFrame);
        auxStrap.position.set(-(L.lowerBoxW * 0.5 + 0.01 * S), L.baseH + L.lowerBoxH * 0.62, 0.04 * S);
        baseGroup.add(auxStrap);

        const whipPts = [
            [-(L.lowerBoxW * 0.5 + 0.11 * S), L.baseH + L.lowerBoxH * 0.76, -0.02 * S],
            [-(L.lowerBoxW * 0.5 + 0.14 * S), L.baseH + L.lowerBoxH * 0.76 + 0.28 * S, -0.04 * S],
            [-(L.lowerBoxW * 0.5 + 0.17 * S), Math.min(L.yawY - 0.14 * S, L.baseH + L.lowerBoxH * 0.76 + 0.56 * S), -0.06 * S]
        ];
        const auxWhip = makeMesh('mast_aux_whip_rod', makeTaperedTube(whipPts, [0.016 * S, 0.011 * S, 0.006 * S], 10, 8), matMetal);
        baseGroup.add(auxWhip);

        const auxLed = makeMesh('mast_aux_pod_led', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        auxLed.position.set(-(L.lowerBoxW * 0.5 + 0.11 * S), L.baseH + L.lowerBoxH * 0.68, 0.18 * S);
        baseGroup.add(auxLed);
    }

    const colGroup = makeGroup('mast_column_assembly');
    animGroup.add(colGroup);

    const mastColumn = markNamedPart(makeMesh('mast_main_column', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.colH, 0.30 * S, 0.04 * S, 2, smoothVal, 0.86)), matArmor));
    mastColumn.position.set(0, L.colY, 0);
    colGroup.add(mastColumn);

    const midCollar = makeMesh('mast_mid_collar', makeRoundedBox(0.40 * S, 0.10 * S, 0.38 * S, 0.02 * S, 2, smoothVal), matFrame);
    midCollar.position.set(0, L.colY, 0);
    colGroup.add(midCollar);

    for (const sgn of [-1, 1]) {
        const strut = makeStrutBetween(
            `mast_column_gusset_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.28 * S, L.baseH + L.lowerBoxH - 0.03 * S, 0.02 * S],
            [sgn * 0.14 * S, L.colY + 0.02 * S, 0.02 * S],
            [0.036 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: colGroup }
        );
        colGroup.add(strut);
    }

    const cablePts = [
        [0, L.baseH + L.lowerBoxH * 0.82, -L.lowerBoxD * 0.42],
        [0, L.colY - L.colH * 0.20, -0.21 * S],
        [0, L.colY + L.colH * 0.25, -0.20 * S],
        [0, L.yawY - 0.08 * S, -0.14 * S]
    ];
    const rearConduit = markNamedPart(makeMesh('mast_rear_conduit', makeTaperedTube(cablePts, [0.038 * S, 0.034 * S, 0.032 * S, 0.030 * S], 14, 10), matRubber));
    colGroup.add(rearConduit);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.04 * S, 0], [L.rSlew + 0.04 * S, 0.055 * S],
        [L.rSlew, 0.075 * S], [L.rSlew, 0.12 * S], [0, 0.12 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('mast_slew_ring', slewRingGeo, matFrame));
    slewRing.position.set(0, L.yawY - 0.10 * S, 0);
    colGroup.add(slewRing);
    slewRingGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turretHead = markNamedPart(makeMesh('mast_turret_head', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.042 * S, 2, smoothVal, 0.92)), matArmorSpin));
    turretHead.position.set(0, L.turretH * 0.5 + 0.01 * S, -0.02 * S);
    turretYaw.add(turretHead);

    const turretCap = makeMesh('mast_turret_top_cap', makeRoundedBox(L.turretW * 0.78, 0.065 * S, L.turretD * 0.78, 0.018 * S, 2, smoothVal), matTrim);
    turretCap.position.set(0, L.turretH + 0.035 * S, -0.02 * S);
    turretYaw.add(turretCap);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`mast_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, L.turretH * 0.72, L.turretD * 0.62, 0.018 * S, 2, smoothVal), matFrame);
        cheek.position.set(sgn * (L.turretW * 0.5 + 0.022 * S), L.turretH * 0.52, -0.02 * S);
        turretYaw.add(cheek);
    }

    const rearCounterweight = markNamedPart(makeMesh('mast_rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.76, L.turretH * 0.76, 0.22 * S, 0.026 * S, 2, smoothVal)), matFrame));
    rearCounterweight.position.set(0, L.turretH * 0.50, -(L.turretD * 0.5 + 0.09 * S));
    turretYaw.add(rearCounterweight);

    const rearHeatFinGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`mast_turret_fin_${f + 1}`, rearHeatFinGeo, matMetal);
        fin.position.set(0, L.turretH * 0.30 + f * 0.075 * S, -(L.turretD * 0.5 + 0.205 * S));
        turretYaw.add(fin);
    }
    rearHeatFinGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconBase = makeMesh('mast_beacon_collar', beaconBaseGeo, matFrame);
    beaconBase.position.set(0, L.turretH + 0.06 * S, -0.02 * S);
    turretYaw.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('mast_top_beacon', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0, L.turretH + 0.145 * S, -0.02 * S);
    turretYaw.add(beaconDome);

    const bladeProfile = [
        [-0.048 * S, 0], [0.048 * S, 0],
        [0.032 * S, L.bladeLen * 0.65], [0.016 * S, L.bladeLen],
        [-0.022 * S, L.bladeLen * 0.94], [-0.040 * S, L.bladeLen * 0.32]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, 0.024 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    for (let i = 0; i < L.antennaCount; i++) {
        const u = L.antennaCount === 1 ? 0 : (i / (L.antennaCount - 1)) * 2 - 1;
        const bx = u * (L.turretW * 0.44);
        const bz = -0.10 * S - Math.abs(u) * 0.08 * S;
        const blade = markNamedPart(makeMesh(`mast_antenna_blade_${i + 1}`, bladeGeo, i % 2 === 0 ? matArmorSpin : matMetal));
        blade.position.set(bx, L.turretH + 0.02 * S, bz);
        blade.rotation.z = -u * 0.24;
        blade.rotation.x = -0.14;
        turretYaw.add(blade);
    }
    bladeGeo.dispose();

    const dishYoke = makeMesh('mast_dish_yoke', makeRoundedBox(0.24 * S, 0.14 * S, 0.14 * S, 0.022 * S, 2, smoothVal), matFrame);
    dishYoke.position.set(0, L.turretH * 0.54, L.turretD * 0.5 + 0.04 * S);
    turretYaw.add(dishYoke);

    const dishPitch = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', turretYaw, [0, L.turretH * 0.54, L.turretD * 0.5 + 0.10 * S], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 25] }
    }));
    const dishOffset = makeOffsetGroup(dishPitch, 'dish_tilt_offset', { rot: [-0.22, 0, 0] });

    const dishBackHub = makeMesh('mast_dish_back_hub', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.04 * S], [0.09 * S, 0.08 * S], [0, 0.08 * S]
    ], 14), matFrame);
    dishBackHub.rotation.x = Math.PI * 0.5;
    dishBackHub.position.set(0, 0, 0);
    dishOffset.add(dishBackHub);

    const dishShellGeo = makeLatheProfile([
        [0, 0.05 * S], [0.12 * S, 0.06 * S], [0.24 * S, 0.10 * S], [L.rDish, 0.17 * S],
        [L.rDish + 0.016 * S, 0.18 * S], [L.rDish + 0.016 * S, 0.145 * S],
        [0.24 * S, 0.07 * S], [0.12 * S, 0.03 * S], [0, 0.02 * S]
    ], 24);
    dishShellGeo.rotateX(Math.PI * 0.5);
    const dishShell = markNamedPart(makeMesh('mast_radar_dish', bakeConvexEdgeHighlight(dishShellGeo), matArmorSpin));
    dishOffset.add(dishShell);
    dishShellGeo.dispose();

    const dishRimGeo = new THREE.TorusGeometry(L.rDish + 0.008 * S, 0.018 * S, 8, 24);
    const dishRim = makeMesh('mast_radar_dish_rim', dishRimGeo, matTrim);
    dishRim.position.set(0, 0, 0.165 * S);
    dishOffset.add(dishRim);
    dishRimGeo.dispose();

    for (let r = 0; r < 3; r++) {
        const ang = (r / 3) * Math.PI * 2 + Math.PI / 6;
        const strut = makeStrutBetween(
            `mast_feed_strut_${r + 1}`,
            [Math.cos(ang) * L.rDish * 0.86, Math.sin(ang) * L.rDish * 0.86, 0.145 * S],
            [0, 0, 0.30 * S],
            [0.012 * S, 0.010 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 6, parent: dishOffset }
        );
        dishOffset.add(strut);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, 0.30 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feedCapGeo = makeLatheProfile([[0, -0.04 * S], [0.056 * S, -0.04 * S], [0.068 * S, 0.01 * S], [0.045 * S, 0.04 * S], [0, 0.04 * S]], 12);
    feedCapGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('mast_feed_horn_housing', feedCapGeo, matFrame));
    feedCapGeo.dispose();

    const feedCore = markNamedPart(makeMesh('mast_feed_emitter_core', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlow, false));
    feedCore.position.set(0, 0, 0.036 * S);
    corePivot.add(feedCore);

    addSocket('port_a', animGroup, [-(L.lowerBoxW * 0.5 + 0.125 * S), L.baseH + L.lowerBoxH * 0.36, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.lowerBoxW * 0.5 + 0.125 * S, L.baseH + L.lowerBoxH * 0.36, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_beacon', turretYaw, [0, L.turretH + 0.19 * S, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_mast_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(colGroup, { name: 'col_mast_column', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_mast_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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