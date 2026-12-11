// Asset: stealth_radar_kit | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Tripod stealth base, 360-deg AESA phased-array turret, telescoping elevation piston, optional ECM jammer pods & field PPI comms console.

export const meta = {
    id: 'stealth_radar_kit',
    name: 'Stealth Radar Kit',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_array', 'tactical_console'],
    sceneTags: ['radar', 'stealth', 'military', 'tactical', 'comms', 'scanner', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'desert_recon', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSideConsole: { type: 'boolean', group: 'structure', default: true },
        hasJammerPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Recon Kit',
            values: { colorway: 'obsidian_stealth', accentColor: '', dishSpan: 1.0, hasSideConsole: true, hasJammerPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Field Mast',
            values: { colorway: 'desert_recon', accentColor: '', dishSpan: 0.8, hasSideConsole: false, hasJammerPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic AESA Array',
            values: { colorway: 'arctic_ops', accentColor: '', dishSpan: 1.25, hasSideConsole: true, hasJammerPods: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Sweep',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', dishSpan: 1.05, hasSideConsole: true, hasJammerPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert ECM Relay',
            values: { colorway: 'desert_recon', accentColor: '#FF9E2C', dishSpan: 1.15, hasSideConsole: false, hasJammerPods: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_field_generator', 'stealth_comms_relay', 'deployable_drone_pad', 'mobile_ecm_jammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'desert_recon', 'arctic_ops'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishSpan = clamp(options.dishSpan, 0.8, 1.25, 1.0);
    const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
    const hasJammerPods = options.hasJammerPods !== undefined ? Boolean(options.hasJammerPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishSpan, hasSideConsole, hasJammerPods, nightMode, scale: S });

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
        obsidian_stealth: { armor: '#2E343E', frame: '#3E4652', machined: '#B8C4D0', trim: '#D4A24C', rubber: '#1F2329', glow: '#00E5FF' },
        desert_recon: { armor: '#8E7D63', frame: '#4A463E', machined: '#C4C9CE', trim: '#C97B3A', rubber: '#26231F', glow: '#FF9E2C' },
        arctic_ops: { armor: '#DCE4EC', frame: '#475261', machined: '#B8C4D0', trim: '#2F6FD6', rubber: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        dishSpan,
        rCore: 0.34 * S,
        coreY: 0.34 * S,
        coreH: 0.28 * S,
        footSpread: 0.72 * S,
        rFoot: 0.115 * S,
        footH: 0.055 * S,
        rMast: 0.135 * S,
        slewY: 1.08 * S,
        rSlew: 0.23 * S,
        trunnionLocalY: 0.22 * S,
        trunnionHalfW: 0.19 * S,
        panelW: 0.96 * S * dishSpan,
        panelH: 0.62 * S * Math.pow(dishSpan, 0.65),
        panelD: 0.13 * S,
        consoleX: -0.66 * S,
        consoleZ: 0.38 * S,
        consoleW: 0.44 * S,
        consoleH: 0.24 * S,
        consoleD: 0.34 * S
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.35,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matRotorArmor = makeMat('mat_radar_rotor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.35,
        microKind: 'carbon_weave', weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matRotorFrame = makeMat('mat_radar_rotor_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMachined = makeMat('mat_radar_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matAesaFace = makeCanvasDecal('mat_radar_aesa_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3544';
        ctx2d.lineWidth = 4;
        const cols = 8;
        const rows = 5;
        const padX = w * 0.07;
        const padY = h * 0.10;
        const cellW = (w - padX * 2) / cols;
        const cellH = (h - padY * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = padX + (c + 0.5) * cellW;
                const cy = padY + (r + 0.5) * cellH;
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#202834' : '#1C222C';
                ctx2d.fillRect(cx - cellW * 0.42, cy - cellH * 0.40, cellW * 0.84, cellH * 0.80);
                ctx2d.strokeRect(cx - cellW * 0.42, cy - cellH * 0.40, cellW * 0.84, cellH * 0.80);
                ctx2d.fillStyle = '#3B485C';
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, Math.min(cellW, cellH) * 0.14, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(padX * 0.6, padY * 0.6, w - padX * 1.2, h - padY * 1.2);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AESA-X9 STEALTH', padX, h - padY * 0.22, w * 0.65);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.46, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPpiScreen = makeCanvasDecal('mat_radar_ppi_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09141C';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.44;
        const cy = h * 0.52;
        const rMax = Math.min(w, h) * 0.36;
        ctx2d.strokeStyle = '#184A5E';
        ctx2d.lineWidth = 3;
        for (let i = 1; i <= 3; i++) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * (i / 3), 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - rMax, cy); ctx2d.lineTo(cx + rMax, cy);
        ctx2d.moveTo(cx, cy - rMax); ctx2d.lineTo(cx, cy + rMax);
        ctx2d.stroke();
        const grad = ctx2d.createRadialGradient(cx, cy, 4, cx, cy, rMax);
        grad.addColorStop(0, 'rgba(0, 229, 255, 0.35)');
        grad.addColorStop(1, 'rgba(0, 229, 255, 0.02)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rMax, -Math.PI * 0.65, -Math.PI * 0.22);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.22) * rMax, cy + Math.sin(-Math.PI * 0.22) * rMax);
        ctx2d.stroke();
        const blips = [[0.28, -0.45], [-0.42, 0.22], [0.55, 0.36]];
        ctx2d.fillStyle = '#FF9E2C';
        for (const [bx, by] of blips) {
            ctx2d.beginPath();
            ctx2d.arc(cx + bx * rMax, cy + by * rMax, 8, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('TRACK: 03', w * 0.06, h * 0.12, w * 0.45);
        ctx2d.fillText('LPI: ON', w * 0.72, h * 0.32, w * 0.24);
        ctx2d.fillText('RNG 40K', w * 0.72, h * 0.46, w * 0.24);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.72, h * 0.62, w * 0.20, 14);
        ctx2d.fillRect(w * 0.72, h * 0.72, w * 0.14, 14);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_rotor_armor) matByName.mat_radar_rotor_armor.color.set(p.armor);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_rotor_frame) matByName.mat_radar_rotor_frame.color.set(p.frame);
        if (matByName.mat_radar_machined) matByName.mat_radar_machined.color.set(p.machined);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_rubber) matByName.mat_radar_rubber.color.set(p.rubber);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.32);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.55);
        }
        if (matByName.mat_radar_aesa_face) {
            setDayEmissive(matByName.mat_radar_aesa_face, g, 0.18);
            setNightEmissive(matByName.mat_radar_aesa_face, g, 0.85);
        }
        if (matByName.mat_radar_ppi_screen) {
            setDayEmissive(matByName.mat_radar_ppi_screen, g, 0.35);
            setNightEmissive(matByName.mat_radar_ppi_screen, g, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_base', order: 'XYZ', axes: []
    }));

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rCore, Math.sin(a) * L.rCore]);
    }
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.coreH, 0.025 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.03 * S }));
    const coreMesh = markNamedPart(makeMesh('radar_core_plinth', coreGeo, matArmor));
    coreMesh.position.set(0, L.coreY, 0);
    chassisPivot.add(coreMesh);
    coreGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.27 * S, 0.045 * S], [0.21 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const coreCap = makeMesh('radar_core_collar', coreCapGeo, matFrame);
    coreCap.position.set(0, L.coreY + L.coreH * 0.5 - 0.01 * S, 0);
    chassisPivot.add(coreCap);
    coreCapGeo.dispose();

    const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55], [L.rFoot * 0.72, L.footH], [0, L.footH]
    ], 14);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.09 * S], [0.042 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const knuckleGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.024 * S, 2, smooth);
    const boltGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.6);

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const dirX = Math.sin(ang);
        const dirZ = Math.cos(ang);
        const hipX = dirX * (L.rCore * 0.86);
        const hipZ = dirZ * (L.rCore * 0.86);
        const footX = dirX * L.footSpread;
        const footZ = dirZ * L.footSpread;

        const knuckle = makeMesh(`radar_leg_knuckle_${i + 1}`, knuckleGeo, matFrame);
        knuckle.position.set(hipX, L.coreY, hipZ);
        knuckle.rotation.y = ang;
        chassisPivot.add(knuckle);

        const foot = markNamedPart(makeMesh(`radar_foot_pad_${i + 1}`, footPadGeo, matRubber));
        foot.position.set(footX, 0, footZ);
        chassisPivot.add(foot);

        const jack = makeMesh(`radar_level_jack_${i + 1}`, jackGeo, matMachined);
        jack.position.set(footX, L.footH - 0.012 * S, footZ);
        chassisPivot.add(jack);

        makeStrutBetween(
            `radar_outrigger_strut_${i + 1}`,
            [hipX, L.coreY + 0.02 * S, hipZ],
            [footX, L.footH + 0.055 * S, footZ],
            [0.056 * S, 0.044 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `radar_outrigger_brace_${i + 1}`,
            [dirX * (L.rCore * 0.58), L.coreY - 0.09 * S, dirZ * (L.rCore * 0.58)],
            [dirX * (L.footSpread * 0.68), L.footH + 0.11 * S, dirZ * (L.footSpread * 0.68)],
            0.024 * S,
            matMachined,
            { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );

        for (const sideSgn of [-1, 1]) {
            const perpX = Math.cos(ang) * sideSgn * 0.068 * S;
            const perpZ = -Math.sin(ang) * sideSgn * 0.068 * S;
            const bolt = makeMesh(`radar_foot_bolt_${i + 1}_${sideSgn > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
            bolt.position.set(footX + perpX, L.footH * 0.72, footZ + perpZ);
            chassisPivot.add(bolt);
        }
    }
    footPadGeo.dispose();
    jackGeo.dispose();
    knuckleGeo.dispose();

    const mastBaseY = L.coreY + L.coreH * 0.5 + 0.04 * S;
    const mastH = L.slewY - mastBaseY;
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.18, 0], [L.rMast * 1.18, mastH * 0.14],
        [L.rMast, mastH * 0.18], [L.rMast * 0.94, mastH * 0.82],
        [L.rSlew * 0.86, mastH * 0.86], [L.rSlew * 0.86, mastH], [0, mastH]
    ], 16);
    const mastMesh = markNamedPart(makeMesh('radar_telescoping_mast', mastGeo, matFrame));
    mastMesh.position.set(0, mastBaseY, 0);
    chassisPivot.add(mastMesh);
    mastGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.24, 0], [L.rMast * 1.24, 0.032 * S], [0, 0.032 * S]
    ], 16);
    for (let r = 0; r < 3; r++) {
        const ring = makeMesh(`radar_mast_collar_${r + 1}`, ringGeo, r === 1 ? matTrim : matMachined);
        ring.position.set(0, mastBaseY + mastH * (0.30 + r * 0.18), 0);
        chassisPivot.add(ring);
    }
    ringGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48), 0.065 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('radar_slew_ring', slewGearGeo, matMachined));
    slewGear.position.set(0, L.slewY - 0.035 * S, 0);
    chassisPivot.add(slewGear);
    slewGearGeo.dispose();

    const jbox = makeMesh('radar_rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, smooth)), matArmor);
    jbox.position.set(0, L.coreY + 0.02 * S, -(L.rCore * 0.92));
    chassisPivot.add(jbox);

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.052 * S, 0.028 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const pf = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matMachined);
        pf.rotation.z = -sgn * Math.PI * 0.5;
        pf.position.set(sgn * 0.13 * S, L.coreY + 0.02 * S, -(L.rCore * 0.94));
        chassisPivot.add(pf);
    }
    portFlangeGeo.dispose();

    const gpsBase = makeMesh('radar_gps_puck_base', makeRoundedBox(0.11 * S, 0.05 * S, 0.11 * S, 0.015 * S, 2, smooth), matFrame);
    gpsBase.position.set(0.21 * S, L.coreY + L.coreH * 0.5 + 0.018 * S, -0.10 * S);
    const gpsBeacon = makeMesh('radar_base_status_led', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    gpsBeacon.position.set(0.21 * S, L.coreY + L.coreH * 0.5 + 0.055 * S, -0.10 * S);
    chassisPivot.add(gpsBase, gpsBeacon);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokePts = [
        [-0.24 * S, -0.16 * S], [0.24 * S, -0.16 * S],
        [0.29 * S, 0.02 * S], [0.21 * S, 0.18 * S],
        [-0.21 * S, 0.18 * S], [-0.29 * S, 0.02 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.11 * S, 0.018 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.025 * S }));
    const yokeMesh = markNamedPart(makeMesh('radar_turret_yoke', yokeGeo, matRotorArmor));
    yokeMesh.position.set(0, 0.05 * S, 0);
    turretYawPivot.add(yokeMesh);
    yokeGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.24 * S, 0.22 * S, 0.018 * S, 2, smooth));
    const capGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.048 * S, 0.046 * S], [0, 0.046 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matRotorFrame);
        cheek.position.set(sgn * L.trunnionHalfW, 0.16 * S, 0.01 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMachined);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.032 * S), L.trunnionLocalY, 0.01 * S);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const cwBox = makeMesh('radar_turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.15 * S, 0.18 * S, 0.022 * S, 2, smooth)), matRotorArmor);
    cwBox.position.set(0, 0.11 * S, -0.19 * S);
    turretYawPivot.add(cwBox);

    const cwFinGeo = makeRoundedBox(0.26 * S, 0.018 * S, 0.045 * S, 0.005 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`radar_cw_louver_${f + 1}`, cwFinGeo, matRotorFrame);
        fin.position.set(0, 0.07 * S + f * 0.042 * S, -0.285 * S);
        turretYawPivot.add(fin);
    }
    cwFinGeo.dispose();

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0.01 * S], {
        role: 'elevation_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));
    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-0.28, 0, 0] });

    const hw = L.panelW * 0.5;
    const hh = L.panelH * 0.5;
    const ch = 0.14 * S * Math.pow(L.dishSpan, 0.5);
    const panelPts = [
        [-hw + ch, -hh], [hw - ch, -hh],
        [hw, -hh + ch], [hw, hh - ch],
        [hw - ch, hh], [-hw + ch, hh],
        [-hw, hh - ch], [-hw, -hh + ch]
    ];
    const panelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(panelPts, L.panelD, 0.022 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.018 * S }));
    const panelMesh = markNamedPart(makeMesh('radar_aesa_panel', panelGeo, matRotorArmor));
    panelMesh.position.set(0, 0.14 * S, 0.05 * S);
    radarPitchOffset.add(panelMesh);
    panelGeo.dispose();

    const bezelW = L.panelW * 0.84;
    const bezelH = L.panelH * 0.78;
    const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.045 * S, 0.045 * S, 0.025 * S, 0.008 * S, { upAxis: '+z' });
    const bezelMesh = makeMesh('radar_aesa_bezel', bezelGeo, matRotorFrame);
    bezelMesh.position.set(0, 0.14 * S, 0.05 * S + L.panelD * 0.5 + 0.012 * S);
    radarPitchOffset.add(bezelMesh);
    bezelGeo.dispose();

    mountSurfaceDecal('radar_aesa_grid_decal', panelMesh, matAesaFace, [bezelW * 0.84, bezelH * 0.80], {
        face: '+z', surfaceOffset: 0.018 * S, parent: radarPitchOffset
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', radarPitchOffset, [0, 0.14 * S + hh + 0.015 * S, 0.05 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const iffHousing = makeMesh('radar_iff_housing', makeRoundedBox(0.18 * S, 0.055 * S, 0.08 * S, 0.014 * S, 2, smooth), matRotorFrame);
    iffHousing.position.set(0, 0.018 * S, 0);
    const iffEmitter = makeMesh('radar_iff_emitter', makeRoundedBox(0.12 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGlow, false);
    iffEmitter.position.set(0, 0.022 * S, 0.032 * S);
    corePivot.add(iffHousing, iffEmitter);

    const backFinGeo = makeRoundedBox(L.panelW * 0.62, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let b = 0; b < 4; b++) {
        const bFin = makeMesh(`radar_rear_heatsink_${b + 1}`, backFinGeo, matRotorFrame);
        bFin.position.set(0, 0.14 * S - hh * 0.42 + b * (hh * 0.28), 0.05 * S - L.panelD * 0.5 - 0.024 * S);
        radarPitchOffset.add(bFin);
    }
    backFinGeo.dispose();

    const rearHatch = makeMesh('radar_rear_service_hatch', makeRoundedBox(0.28 * S, 0.22 * S, 0.045 * S, 0.012 * S, 2, smooth), matTrim);
    rearHatch.position.set(0, 0.14 * S, 0.05 * S - L.panelD * 0.5 - 0.048 * S);
    radarPitchOffset.add(rearHatch);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const hb = makeMesh(`radar_hatch_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMachined);
            hb.position.set(sx * 0.105 * S, 0.14 * S + sy * 0.075 * S, 0.05 * S - L.panelD * 0.5 - 0.072 * S);
            radarPitchOffset.add(hb);
        }
    }

    const mountBracketGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.10 * S, 0.016 * S, 2, smooth);
    const mountBracket = makeMesh('radar_trunnion_bridge', mountBracketGeo, matRotorFrame);
    mountBracket.position.set(0, 0.0, 0.0);
    radarPitchOffset.add(mountBracket);
    mountBracketGeo.dispose();

    buildTelescopingPiston(
        'radar_elev_piston',
        turretYawPivot, [0, 0.15 * S, -0.14 * S],
        radarPitchOffset, [0, 0.10 * S, -0.05 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matRotorFrame, rod: matMachined },
        { embed: 0.016 * S, maxStrokeRatio: 1.45 }
    );

    if (hasJammerPods) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.16 * S, 0.02 * S, 2, smooth));
        const lensGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.02 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);
        lensGeo.rotateX(Math.PI * 0.5);
        const whipGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.006 * S, 0.24 * S], [0, 0.25 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * (hw + 0.105 * S);
            makeStrutBetween(
                `radar_jammer_pylon_${tag}`,
                [sgn * (hw - 0.02 * S), 0.14 * S, 0.04 * S],
                [podX, 0.14 * S, 0.04 * S],
                0.028 * S,
                matRotorFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: radarPitchOffset }
            );
            const pod = markNamedPart(makeMesh(`radar_ecm_pod_${tag}`, podGeo, matRotorArmor));
            pod.position.set(podX, 0.14 * S, 0.04 * S);
            radarPitchOffset.add(pod);

            const lens = makeMesh(`radar_ecm_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(podX, 0.18 * S, 0.115 * S);
            radarPitchOffset.add(lens);

            const whip = makeMesh(`radar_ecm_dipole_${tag}`, whipGeo, matMachined);
            whip.position.set(podX, 0.26 * S, 0.02 * S);
            radarPitchOffset.add(whip);
        }
        podGeo.dispose();
        lensGeo.dispose();
        whipGeo.dispose();
    }

    let consoleGroup = null;
    if (hasSideConsole) {
        consoleGroup = makeGroup('radar_field_console_group');
        consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
        consoleGroup.rotation.y = 0.52;
        chassisPivot.add(consoleGroup);

        const caseBase = markNamedPart(makeMesh('radar_console_case', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 2, smooth)), matArmor));
        caseBase.position.set(0, L.consoleH * 0.5, 0);
        consoleGroup.add(caseBase);

        const bumperGeo = makeRoundedBox(L.consoleW + 0.024 * S, 0.045 * S, L.consoleD + 0.024 * S, 0.018 * S, 2, 2.5);
        const bumper = makeMesh('radar_console_bumper', bumperGeo, matRubber);
        bumper.position.set(0, 0.024 * S, 0);
        consoleGroup.add(bumper);
        bumperGeo.dispose();

        const lidPivot = makeGroup('radar_console_lid_frame');
        lidPivot.position.set(0, L.consoleH - 0.01 * S, -L.consoleD * 0.40);
        lidPivot.rotation.x = -0.34;
        consoleGroup.add(lidPivot);

        const lidW = L.consoleW * 0.94;
        const lidH = 0.30 * S;
        const lidShell = markNamedPart(makeMesh('radar_console_lid', bakeConvexEdgeHighlight(makeRoundedBox(lidW, lidH, 0.048 * S, 0.016 * S, 2, smooth)), matFrame));
        lidShell.position.set(0, lidH * 0.5, 0);
        lidPivot.add(lidShell);

        mountSurfaceDecal('radar_console_ppi_decal', lidShell, matPpiScreen, [lidW * 0.82, lidH * 0.74], {
            face: '+z', surfaceOffset: 0.005 * S, parent: lidPivot
        });

        const screenGlass = makeMesh('radar_console_glass', makeRoundedBox(lidW * 0.84, lidH * 0.76, 0.008 * S, 0.004 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(0, lidH * 0.5, 0.032 * S);
        lidPivot.add(screenGlass);

        const knobGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (let k = 0; k < 3; k++) {
            const knob = makeMesh(`radar_console_dial_${k + 1}`, knobGeo, k === 0 ? matTrim : matMachined);
            knob.position.set((-0.11 + k * 0.11) * S, L.consoleH + 0.005 * S, 0.06 * S);
            consoleGroup.add(knob);
        }
        knobGeo.dispose();

        const battPack = makeMesh('radar_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.17 * S, 0.24 * S, 0.02 * S, 2, smooth)), matTrim);
        battPack.position.set(L.consoleW * 0.5 + 0.075 * S, 0.088 * S, -0.02 * S);
        consoleGroup.add(battPack);

        const battLed = makeMesh('radar_battery_led', makeRoundedBox(0.06 * S, 0.02 * S, 0.02 * S, 0.005 * S, 1, 2.4), matGlow, false);
        battLed.position.set(L.consoleW * 0.5 + 0.075 * S, 0.176 * S, 0.05 * S);
        consoleGroup.add(battLed);

        const cablePts = [
            [L.consoleX + 0.16 * S, 0.09 * S, L.consoleZ - 0.10 * S],
            [L.consoleX * 0.62, 0.032 * S, L.consoleZ * 0.45],
            [-0.24 * S, 0.14 * S, 0.06 * S],
            [-0.18 * S, L.coreY - 0.04 * S, 0.02 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.022 * S, 14, 8);
        chassisPivot.add(makeMesh('radar_umbilical_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }
    boltGeo.dispose();

    addSocket('port_a', chassisPivot, [-0.22 * S, L.coreY + 0.02 * S, -(L.rCore * 0.94)], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.22 * S, L.coreY + 0.02 * S, -(L.rCore * 0.94)], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('radar_emitter', radarPitchOffset, [0, 0.14 * S, 0.05 * S + L.panelD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([coreMesh, mastMesh], { name: 'col_radar_base', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider([yokeMesh, panelMesh], { name: 'col_radar_array', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_field_console', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    }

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