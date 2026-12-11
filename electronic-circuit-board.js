// Asset: electronic_circuit_board | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized engineering microcontroller PCB showcase on optional lab telemetry pedestal
// Features: Conformal 512px silkscreen traces, finned CPU fan / bare silicon core, capacitors, GPIO & rear EMI heat-pipe

export const meta = {
    id: 'electronic_circuit_board',
    name: 'Electronic Circuit Board',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_hardware', 'telemetry_display'],
    sceneTags: ['electronics', 'pcb', 'circuit_board', 'microcontroller', 'science', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solder_emerald', options: ['solder_emerald', 'cobalt_dev', 'matte_obsidian', 'crimson_proto'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        capacitorCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasHeatsinkFan: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Lab PCB',
            values: { colorway: 'solder_emerald', accentColor: '', scale: 1.0, capacitorCount: 4, hasHeatsinkFan: true, hasPedestal: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Dev Module',
            values: { colorway: 'cobalt_dev', accentColor: '', scale: 0.85, capacitorCount: 2, hasHeatsinkFan: false, hasPedestal: false, nightMode: false }
        },
        grand_max: {
            label: 'Obsidian Flagship Board',
            values: { colorway: 'matte_obsidian', accentColor: '', scale: 1.18, capacitorCount: 6, hasHeatsinkFan: true, hasPedestal: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', scale: 1.0, capacitorCount: 5, hasHeatsinkFan: true, hasPedestal: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Bare-Die Proto',
            values: { colorway: 'crimson_proto', accentColor: '#FF9E2C', scale: 1.05, capacitorCount: 4, hasHeatsinkFan: false, hasPedestal: true, nightMode: false }
        }
    },
    relatedAssets: ['oscilloscope_bench_unit', 'microchip_silicon_wafer', 'robotic_servo_module', 'digital_multimeter_probe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solder_emerald', 'cobalt_dev', 'matte_obsidian', 'crimson_proto'], 'solder_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const capacitorCount = clampInt(options.capacitorCount, 2, 6, 4);
    const hasHeatsinkFan = options.hasHeatsinkFan !== undefined ? Boolean(options.hasHeatsinkFan) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, capacitorCount, hasHeatsinkFan, hasPedestal, nightMode });

    const PALETTES = {
        solder_emerald: { pcb: '#1E6B43', sleeve: '#2563A8', metal: '#B8C4D0', gold: '#D4A24C', plinth: '#242A32', glow: '#00E5FF' },
        cobalt_dev: { pcb: '#1F4E8C', sleeve: '#2B8A6E', metal: '#C2CDD8', gold: '#E0B052', plinth: '#202630', glow: '#FF9E2C' },
        matte_obsidian: { pcb: '#232830', sleeve: '#3A4A5E', metal: '#98A4B2', gold: '#D9A74A', plinth: '#181C22', glow: '#00E5FF' },
        crimson_proto: { pcb: '#8F242C', sleeve: '#2E3B4E', metal: '#BCC6D0', gold: '#E0B454', plinth: '#262428', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.solder_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const boardW = 1.12 * S;
    const boardH = 0.74 * S;
    const boardD = 0.068 * S;
    const plinthW = 1.24 * S;
    const plinthH = 0.14 * S;
    const plinthD = 0.48 * S;
    const boardCenterY = hasPedestal ? (plinthH + 0.055 * S + boardH * 0.5) : (0.065 * S + boardH * 0.5);

    const L = strictLayout({
        S, boardW, boardH, boardD, plinthW, plinthH, plinthD, boardCenterY,
        zFront: boardD * 0.5,
        zRear: -boardD * 0.5,
        cpuX: -0.06 * S,
        cpuY: boardCenterY + 0.02 * S,
        cpuSize: 0.32 * S,
        capacitorCount,
        hasHeatsinkFan: hasHeatsinkFan ? 1 : 0,
        hasPedestal: hasPedestal ? 1 : 0
    });

    const matPcb = makeMat('mat_pcb_substrate', 'primary_surface', {
        color: pal.pcb, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.48, microKind: 'panel_lines'
    });
    const matChipDark = makeMat('mat_pcb_ic_epoxy', 'secondary_trim', {
        color: '#20242B', roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_pcb_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matAluminum = makeMat('mat_pcb_aluminum', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGold = makeMat('mat_pcb_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_pcb_copper', 'metal_hardware', {
        color: '#C87542', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matSleeve = makeMat('mat_pcb_cap_sleeve', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.46, metalness: 0.05
    });
    const matGlass = makeMat('mat_pcb_die_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_pcb_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrontSilk = makeCanvasDecal('mat_pcb_front_silk', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(224, 180, 84, 0.88)';
        ctx2d.lineWidth = 4;
        const tracePaths = [
            [[50, 95], [140, 95], [175, 130], [230, 130]],
            [[50, 120], [125, 120], [160, 155], [220, 155]],
            [[50, 260], [130, 260], [165, 225], [220, 225]],
            [[290, 145], [355, 145], [385, 115], [460, 115]],
            [[290, 185], [375, 185], [405, 215], [465, 215]],
            [[290, 235], [350, 235], [385, 270], [450, 270]],
            [[160, 310], [210, 310], [240, 280], [240, 250]],
            [[265, 310], [265, 250]]
        ];
        for (const pts of tracePaths) {
            ctx2d.beginPath();
            ctx2d.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) ctx2d.lineTo(pts[i][0], pts[i][1]);
            ctx2d.stroke();
            const end = pts[pts.length - 1];
            ctx2d.fillStyle = '#E6BD63';
            ctx2d.beginPath();
            ctx2d.arc(end[0], end[1], 5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = 'rgba(242, 248, 252, 0.78)';
        ctx2d.lineWidth = 2.5;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = 'rgba(245, 250, 255, 0.92)';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('OP3D-MCU REV 1.0', 34, 48, 230);
        ctx2d.font = 'bold 15px monospace';
        ctx2d.fillText('GPIO 3.3V', 220, 48, 130);
        ctx2d.fillText('PWR 5V', 34, h - 30, 100);
        ctx2d.fillText('BUS-CLK 480MHz', 310, h - 30, 165);
    }, { width: 512, height: 352, transparent: true, alphaTest: 0.15, roughness: 0.35, metalness: 0.25 });

    const matRearSilk = makeCanvasDecal('mat_pcb_rear_silk', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(218, 174, 82, 0.75)';
        ctx2d.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            const y = 60 + i * 44;
            ctx2d.beginPath();
            ctx2d.moveTo(42, y);
            ctx2d.lineTo(135, y);
            ctx2d.lineTo(160, y + 18);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E0B454';
            ctx2d.beginPath();
            ctx2d.arc(42, y, 5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = 'rgba(235, 244, 250, 0.68)';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = 'rgba(238, 246, 252, 0.85)';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('GND PLANE // TEST PADS', 40, 48, 280);
    }, { width: 512, height: 352, transparent: true, alphaTest: 0.15, roughness: 0.38, metalness: 0.22 });

    const matPlaque = makeCanvasDecal('mat_pcb_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i <= 32; i++) {
            const px = 28 + (i / 32) * 185;
            const py = h * 0.55 + Math.sin(i * 0.85) * 26;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#EBF4FA';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MCU CORE V1.0', 238, 62, 245);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('480 MHz // 3.3V OK', 238, 106, 245);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solder_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pcb_substrate) matByName.mat_pcb_substrate.color.set(p.pcb);
        if (matByName.mat_pcb_cap_sleeve) matByName.mat_pcb_cap_sleeve.color.set(p.sleeve);
        if (matByName.mat_pcb_aluminum) matByName.mat_pcb_aluminum.color.set(p.metal);
        if (matByName.mat_pcb_gold) matByName.mat_pcb_gold.color.set(p.gold);
        if (matByName.mat_pcb_plinth) matByName.mat_pcb_plinth.color.set(p.plinth);
        if (matByName.mat_pcb_led) {
            matByName.mat_pcb_led.color.set(g);
            setDayEmissive(matByName.mat_pcb_led, g, 0.35);
            setNightEmissive(matByName.mat_pcb_led, g, 1.55);
        }
        if (matByName.mat_pcb_plaque_decal) {
            setDayEmissive(matByName.mat_pcb_plaque_decal, g, 0.32);
            setNightEmissive(matByName.mat_pcb_plaque_decal, g, 1.35);
        }
    });

    // Base / Pedestal or Compact Desk Clamps
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('pcb_lab_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pcb_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAluminum);
                foot.position.set(sx * (L.plinthW * 0.42), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('pcb_plaque_bezel', makeRoundedBox(0.39 * S, 0.10 * S, 0.042 * S, 0.012 * S, 2, 2.6), matAluminum));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.012 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('pcb_plaque_screen', plaqueBezel, matPlaque, [0.34 * S, 0.074 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const clampGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.014 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const clampMesh = makeMesh(`pcb_cradle_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matAluminum);
            clampMesh.position.set(sx * 0.36 * S, L.plinthH + 0.036 * S, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    } else {
        const deskFootGeo = makeRoundedBox(0.15 * S, 0.095 * S, 0.24 * S, 0.016 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const foot = makeMesh(`pcb_desk_clamp_${sx > 0 ? 'l' : 'r'}`, deskFootGeo, matPlinth);
            foot.position.set(sx * 0.36 * S, 0.048 * S, 0);
            animGroup.add(foot);
        }
        deskFootGeo.dispose();
    }

    // Primary PCB Substrate & Conformal Silkscreens
    const pcbBoard = markNamedPart(makeMesh('pcb_substrate', makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.022 * S, 3, 2.55), matPcb));
    pcbBoard.position.set(0, L.boardCenterY, 0);
    animGroup.add(pcbBoard);

    mountSurfaceDecal('pcb_front_silkscreen', pcbBoard, matFrontSilk, [L.boardW * 0.92, L.boardH * 0.90], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('pcb_rear_silkscreen', pcbBoard, matRearSilk, [L.boardW * 0.88, L.boardH * 0.86], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4 Corner Gold Mounting Rings
    const rMountOuter = 0.028 * S;
    const mountRingGeo = makeLatheProfile([
        [0, -(L.boardD * 0.5 + 0.010 * S)],
        [rMountOuter, -(L.boardD * 0.5 + 0.010 * S)],
        [rMountOuter, L.boardD * 0.5 + 0.010 * S],
        [0, L.boardD * 0.5 + 0.010 * S]
    ], lodSeg(12, 8));
    mountRingGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const ring = makeMesh(`pcb_corner_pad_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, mountRingGeo, matGold);
            ring.position.set(sx * (L.boardW * 0.5 - 0.055 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.055 * S), 0);
            animGroup.add(ring);
        }
    }
    mountRingGeo.dispose();

    // Central Microcontroller Socket, IC Package & Fan/Bare-Die Core
    const cpuSocket = markNamedPart(makeMesh('pcb_cpu_socket', makeRecessedPanel(L.cpuSize, L.cpuSize, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S), matChipDark));
    cpuSocket.position.set(L.cpuX, L.cpuY, L.zFront + 0.008 * S);
    animGroup.add(cpuSocket);

    const pinBarHGeo = makeRoundedBox(L.cpuSize * 0.78, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const pinBarVGeo = makeRoundedBox(0.014 * S, L.cpuSize * 0.78, 0.026 * S, 0.004 * S, 1, 2.4);
    for (const s of [-1, 1]) {
        const pH = makeMesh(`pcb_cpu_pins_${s > 0 ? 't' : 'b'}`, pinBarHGeo, matGold);
        pH.position.set(L.cpuX, L.cpuY + s * (L.cpuSize * 0.5 + 0.004 * S), L.zFront + 0.004 * S);
        const pV = makeMesh(`pcb_cpu_pins_${s > 0 ? 'l' : 'r'}`, pinBarVGeo, matGold);
        pV.position.set(L.cpuX + s * (L.cpuSize * 0.5 + 0.004 * S), L.cpuY, L.zFront + 0.004 * S);
        animGroup.add(pH, pV);
    }
    pinBarHGeo.dispose();
    pinBarVGeo.dispose();

    const cpuBody = markNamedPart(makeMesh('pcb_cpu_ic_body', makeRoundedBox(L.cpuSize * 0.78, L.cpuSize * 0.78, 0.036 * S, 0.008 * S, 2, 2.5), matChipDark));
    cpuBody.position.set(L.cpuX, L.cpuY, L.zFront + 0.024 * S);
    animGroup.add(cpuBody);

    if (hasHeatsinkFan) {
        const hsBase = markNamedPart(makeMesh('pcb_heatsink_base', makeRoundedBox(L.cpuSize * 0.84, L.cpuSize * 0.84, 0.034 * S, 0.010 * S, 2, 2.5), matAluminum));
        hsBase.position.set(L.cpuX, L.cpuY, L.zFront + 0.048 * S);
        animGroup.add(hsBase);

        const finGeo = makeRoundedBox(L.cpuSize * 0.82, 0.016 * S, 0.048 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const fy = L.cpuY + (i - 2) * (L.cpuSize * 0.16);
            const fin = makeMesh(`pcb_heatsink_fin_${i}`, finGeo, matAluminum);
            fin.position.set(L.cpuX, fy, L.zFront + 0.068 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.cpuX, L.cpuY, L.zFront + 0.098 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rHub = 0.044 * S;
        const hubGeo = makeLatheProfile([[0, -0.014 * S], [rHub, -0.014 * S], [rHub * 0.86, 0.014 * S], [0, 0.014 * S]], lodSeg(14, 10));
        hubGeo.rotateX(Math.PI * 0.5);
        corePivot.add(makeMesh('pcb_fan_hub', hubGeo, matChipDark));
        hubGeo.dispose();

        const bladeGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.4);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const blade = makeMesh(`pcb_fan_blade_${i}`, bladeGeo, matAluminum);
            blade.position.set(Math.cos(ang) * 0.072 * S, Math.sin(ang) * 0.072 * S, 0);
            blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
            corePivot.add(blade);
        }
        bladeGeo.dispose();

        const ledRingGeo = new THREE.TorusGeometry(0.105 * S, 0.009 * S, 8, lodSeg(24, 16));
        corePivot.add(makeMesh('pcb_fan_led_ring', ledRingGeo, matLed, false));
        ledRingGeo.dispose();
    } else {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.cpuX, L.cpuY, L.zFront + 0.052 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dieGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.2)));
        corePivot.add(makeMesh('pcb_silicon_die_core', dieGeo, matLed, false));
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                makeStrutBetween(`pcb_bond_wire_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                    [sx * 0.048 * S, sy * 0.048 * S, 0.004 * S],
                    [sx * 0.115 * S, sy * 0.115 * S, -0.010 * S],
                    0.005 * S, matGold, { embed: 0.006 * S, radialSeg: 6, parent: corePivot });
            }
        }
        const coverGlass = makeMesh('pcb_die_optical_cover', makeRoundedBox(L.cpuSize * 0.72, L.cpuSize * 0.72, 0.014 * S, 0.005 * S, 2, 2.5), matGlass, false);
        coverGlass.position.set(L.cpuX, L.cpuY, L.zFront + 0.070 * S);
        animGroup.add(coverGlass);
    }

    // Electrolytic Capacitor Bank (structure knob: 2..6 capacitors)
    const rCap = 0.036 * S;
    const capH = 0.092 * S;
    const capBodyGeo = makeLatheProfile([
        [0, 0], [rCap, 0], [rCap, capH * 0.88], [rCap * 0.90, capH], [0, capH]
    ], lodSeg(14, 10));
    capBodyGeo.rotateX(Math.PI * 0.5);
    const capTopGeo = makeLatheProfile([
        [0, capH * 0.88], [rCap * 0.88, capH * 0.88], [rCap * 0.84, capH + 0.008 * S], [0, capH + 0.008 * S]
    ], lodSeg(14, 10));
    capTopGeo.rotateX(Math.PI * 0.5);

    const capSlots = [
        [0.24 * S, L.boardCenterY + 0.16 * S],
        [0.24 * S, L.boardCenterY + 0.03 * S],
        [0.24 * S, L.boardCenterY - 0.10 * S],
        [0.37 * S, L.boardCenterY + 0.12 * S],
        [0.37 * S, L.boardCenterY - 0.01 * S],
        [0.24 * S, L.boardCenterY - 0.22 * S]
    ];
    for (let i = 0; i < capacitorCount; i++) {
        const [cx, cy] = capSlots[i];
        const capBody = makeMesh(`pcb_capacitor_body_${i}`, capBodyGeo, matSleeve);
        capBody.position.set(cx, cy, L.zFront - 0.012 * S);
        const capTop = makeMesh(`pcb_capacitor_cap_${i}`, capTopGeo, matAluminum);
        capTop.position.set(cx, cy, L.zFront - 0.012 * S);
        animGroup.add(capBody, capTop);
    }
    capBodyGeo.dispose();
    capTopGeo.dispose();

    // Copper Toroidal Inductor Coil
    const indBase = makeMesh('pcb_inductor_base', makeRoundedBox(0.12 * S, 0.08 * S, 0.032 * S, 0.008 * S, 2, 2.4), matChipDark);
    indBase.position.set(0.39 * S, L.boardCenterY - 0.18 * S, L.zFront + 0.004 * S);
    const rCoil = 0.044 * S;
    const indCoreGeo = new THREE.TorusGeometry(rCoil, 0.016 * S, 8, lodSeg(18, 12));
    const indCore = makeMesh('pcb_inductor_coil', indCoreGeo, matCopper);
    indCore.position.set(0.39 * S, L.boardCenterY - 0.18 * S, L.zFront + 0.044 * S);
    indCore.rotation.x = Math.PI * 0.5;
    animGroup.add(indBase, indCore);
    indCoreGeo.dispose();

    // Secondary Memory & Controller IC Chips (left column)
    const ramChip = markNamedPart(makeMesh('pcb_ram_ic', makeRoundedBox(0.14 * S, 0.20 * S, 0.034 * S, 0.008 * S, 2, 2.5), matChipDark));
    ramChip.position.set(-0.37 * S, L.boardCenterY + 0.13 * S, L.zFront + 0.008 * S);
    const romChip = makeMesh('pcb_rom_ic', makeRoundedBox(0.13 * S, 0.13 * S, 0.032 * S, 0.008 * S, 2, 2.5), matChipDark);
    romChip.position.set(-0.37 * S, L.boardCenterY - 0.13 * S, L.zFront + 0.008 * S);
    animGroup.add(ramChip, romChip);

    // Top GPIO Pin Header Bar
    const gpioY = L.boardCenterY + L.boardH * 0.5 - 0.072 * S;
    const gpioShroud = markNamedPart(makeMesh('pcb_gpio_shroud', makeRoundedBox(0.46 * S, 0.056 * S, 0.046 * S, 0.008 * S, 2, 2.5), matChipDark));
    gpioShroud.position.set(-0.02 * S, gpioY, L.zFront + 0.012 * S);
    animGroup.add(gpioShroud);

    const pinGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.054 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const px = -0.20 * S + i * 0.052 * S;
        const pin = makeMesh(`pcb_gpio_pin_${i}`, pinGeo, matGold);
        pin.position.set(px, gpioY, L.zFront + 0.036 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Left-Edge I/O Ports (USB-C + Barrel Power Jack)
    const usbPort = markNamedPart(makeMesh('pcb_usbc_port', makeRecessedPanel(0.076 * S, 0.12 * S, 0.068 * S, 0.012 * S, 0.018 * S, 0.005 * S, { face: '-x' }), matAluminum));
    usbPort.position.set(-L.boardW * 0.5 + 0.022 * S, L.boardCenterY + 0.16 * S, L.zFront + 0.024 * S);
    const pwrJack = makeMesh('pcb_power_jack', makeRecessedPanel(0.088 * S, 0.098 * S, 0.078 * S, 0.014 * S, 0.020 * S, 0.005 * S, { face: '-x' }), matChipDark);
    pwrJack.position.set(-L.boardW * 0.5 + 0.028 * S, L.boardCenterY - 0.14 * S, L.zFront + 0.028 * S);
    animGroup.add(usbPort, pwrJack);

    // Bottom Gold Edge Connector Strip
    const edgeBar = makeMesh('pcb_edge_connector', makeRoundedBox(0.42 * S, 0.048 * S, 0.024 * S, 0.005 * S, 2, 2.4), matGold);
    edgeBar.position.set(-0.02 * S, L.boardCenterY - L.boardH * 0.5 + 0.042 * S, L.zFront + 0.002 * S);
    animGroup.add(edgeBar);

    // Status LED Array (localized <= 10% accent glow)
    const rLed = 0.015 * S;
    const ledDomeGeo = new THREE.SphereGeometry(rLed, 10, 8);
    const ledBezelGeo = makeLatheProfile([[0, 0], [rLed * 1.35, 0], [rLed * 1.25, 0.018 * S], [0, 0.018 * S]], 10);
    ledBezelGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const lx = 0.31 * S + i * 0.062 * S;
        const ly = L.boardCenterY + 0.255 * S;
        const bezel = makeMesh(`pcb_status_led_bezel_${i}`, ledBezelGeo, matAluminum);
        bezel.position.set(lx, ly, L.zFront - 0.006 * S);
        const dome = makeMesh(`pcb_status_led_${i}`, ledDomeGeo, matLed, false);
        dome.position.set(lx, ly, L.zFront + 0.014 * S);
        animGroup.add(bezel, dome);
    }
    ledDomeGeo.dispose();
    ledBezelGeo.dispose();

    // Rear 3/4 Backplate EMI Shield, VRM Heatsink & Copper Heat-Pipe (Anti-Pancake Back Detail)
    const rearShield = markNamedPart(makeMesh('pcb_rear_emi_shield', makeRecessedPanel(0.42 * S, 0.34 * S, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S), matAluminum));
    rearShield.rotation.y = Math.PI;
    rearShield.position.set(L.cpuX, L.cpuY, L.zRear - 0.008 * S);
    animGroup.add(rearShield);

    const rearVrmSink = makeMesh('pcb_rear_vrm_sink', makeRoundedBox(0.14 * S, 0.38 * S, 0.044 * S, 0.010 * S, 2, 2.5), matChipDark);
    rearVrmSink.position.set(0.32 * S, L.boardCenterY + 0.02 * S, L.zRear - 0.012 * S);
    animGroup.add(rearVrmSink);

    const heatPipeGeo = makeTaperedTube([
        [L.cpuX, L.cpuY, L.zRear - 0.018 * S],
        [0.10 * S, L.cpuY + 0.08 * S, L.zRear - 0.044 * S],
        [0.24 * S, L.cpuY + 0.06 * S, L.zRear - 0.042 * S],
        [0.32 * S, L.cpuY + 0.02 * S, L.zRear - 0.018 * S]
    ], 0.016 * S, lodSeg(16, 10), lodSeg(10, 8), { profile: 'round' });
    const heatPipe = markNamedPart(makeMesh('pcb_rear_heatpipe', heatPipeGeo, matCopper));
    animGroup.add(heatPipe);

    // Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.boardCenterY + L.boardH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [-0.02 * S, L.boardCenterY + L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_pcb_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}