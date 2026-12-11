// Asset: factory_storage_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'factory_storage_tank',
    name: 'Factory Storage Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['storage', 'tank', 'silo', 'factory', 'machinery', 'industrial', 'pressure', 'vessel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_cream', options: ['industrial_cream', 'hazard_amber', 'cryo_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.8, step: 0.1 },
        bandCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasCatwalkLadder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Cream Silo',
            values: { colorway: 'industrial_cream', accentColor: '', tankHeight: 2.1, bandCount: 3, hasCatwalkLadder: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reserve Tank',
            values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.5, bandCount: 2, hasCatwalkLadder: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cryo Tower',
            values: { colorway: 'cryo_cobalt', accentColor: '', tankHeight: 2.8, bandCount: 5, hasCatwalkLadder: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Pressurized',
            values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankHeight: 2.2, bandCount: 4, hasCatwalkLadder: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Hazard Vessel',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', tankHeight: 1.9, bandCount: 3, hasCatwalkLadder: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['factory_pipe_manifold', 'factory_pressure_pump', 'factory_conveyor_sorter', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_cream', 'hazard_amber', 'cryo_cobalt'], 'industrial_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 1.5, 2.8, 2.1);
    const bandCount = clampInt(options.bandCount, 2, 5, 3);
    const hasCatwalkLadder = options.hasCatwalkLadder !== undefined ? Boolean(options.hasCatwalkLadder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, bandCount, hasCatwalkLadder, nightMode, scale: S });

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
        industrial_cream: { shell: '#D8D2C5', frame: '#3A414A', hardware: '#D4A24C', safety: '#E6A825', base: '#4E545E', glow: '#3FB950', code: 'TK-04' },
        hazard_amber: { shell: '#C97B2B', frame: '#2E343D', hardware: '#B8C4D0', safety: '#F2C94C', base: '#3E434C', glow: '#FF9E2C', code: 'HZ-09' },
        cryo_cobalt: { shell: '#3B6FA6', frame: '#28303B', hardware: '#C8D6E5', safety: '#E6A825', base: '#464E59', glow: '#00E5FF', code: 'CR-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.18 * S;
    const legH = 0.44 * S;
    const rTank = 0.62 * S;
    const domeH = 0.28 * S;
    const drumBotY = baseH + legH + 0.14 * S;
    const drumH = Math.max(0.82 * S, tankHeight * S - domeH * 2);
    const drumTopY = drumBotY + drumH;
    const crownTopY = drumTopY + domeH;

    const L = strictLayout({
        S,
        baseW: 1.72 * S,
        baseH,
        baseD: 1.72 * S,
        legH,
        rTank,
        domeH,
        drumBotY,
        drumH,
        drumTopY,
        crownTopY,
        manifoldY: baseH + 0.24 * S,
        portX: 0.92 * S,
        rPipe: 0.125 * S,
        rValve: 0.14 * S,
        rGauge: 0.105 * S,
        rRotor: 0.24 * S,
        rotorY: crownTopY + 0.16 * S,
        rCatwalk: rTank + 0.14 * S,
        sightBotY: drumBotY + drumH * 0.16,
        sightTopY: drumBotY + drumH * 0.84,
        bandCount,
        hasCatwalkLadder: hasCatwalkLadder ? 1 : 0
    });

    const matBase = makeMat('mat_tank_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_tank_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.26,
        hdrMetalness: 0.46,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matHardware = makeMat('mat_tank_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRotorY = makeMat('mat_tank_rotor_y', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matValveZ = makeMat('mat_tank_valve_z', 'metal_hardware', {
        color: '#C93B4B',
        roughness: 0.28,
        metalness: 0.44,
        hdrMetalness: 0.72,
        aoAxis: 'radial_z'
    });
    const matSafety = makeMat('mat_tank_safety', 'secondary_trim', {
        color: pal.safety,
        roughness: 0.48,
        metalness: 0.16
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#AEE4FA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#232830';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = w * 0.30;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 6 ? '#D9383A' : '#232830';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * r0, h * 0.5 + Math.sin(ang) * r0);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * r1, h * 0.5 + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#232830';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#232830';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.44);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.24,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_tank_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222730';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.safety;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.fillStyle = '#222730';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx + 6, h * 0.22);
            ctx2d.lineTo(sx - 14, h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.45, w * 0.84);
        ctx2d.fillStyle = pal.safety;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('PRESSURE VESSEL', w * 0.5, h * 0.67, w * 0.84);
    }, {
        width: 512,
        height: 256,
        roughness: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_hardware) matByName.mat_tank_hardware.color.set(p.hardware);
        if (matByName.mat_tank_rotor_y) matByName.mat_tank_rotor_y.color.set(p.hardware);
        if (matByName.mat_tank_safety) matByName.mat_tank_safety.color.set(p.safety);
        if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.32);
            setNightEmissive(matByName.mat_tank_glow, g, 1.55);
        }
        if (matByName.mat_tank_gauge_decal) {
            setDayEmissive(matByName.mat_tank_gauge_decal, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_tank_gauge_decal, g, 0.95);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'tank_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const anchorGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`tank_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.016 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legFootR = L.rTank * 0.98;
    const legTopR = L.rTank * 0.84;
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.045 * S],
        [0.072 * S, 0.055 * S],
        [0.068 * S, L.legH + 0.16 * S],
        [0.095 * S, L.legH + 0.20 * S],
        [0, L.legH + 0.20 * S]
    ], 12);
    const legAnchors = [];
    for (let i = 0; i < legAngles.length; i++) {
        const a = legAngles[i];
        const fx = Math.cos(a) * legFootR;
        const fz = Math.sin(a) * legFootR;
        const leg = markNamedPart(makeMesh(`tank_support_leg_${i + 1}`, legGeo, matFrame));
        leg.position.set(fx, L.baseH - 0.015 * S, fz);
        animGroup.add(leg);
        legAnchors.push([fx, L.baseH + L.legH * 0.56, fz]);
        makeStrutBetween(
            `tank_leg_gusset_${i + 1}`,
            [fx, L.baseH + L.legH * 0.52, fz],
            [Math.cos(a) * legTopR * 0.55, L.drumBotY - 0.05 * S, Math.sin(a) * legTopR * 0.55],
            0.032 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    legGeo.dispose();

    for (let i = 0; i < legAnchors.length; i++) {
        const pA = legAnchors[i];
        const pB = legAnchors[(i + 1) % legAnchors.length];
        makeStrutBetween(`tank_leg_brace_${i + 1}`, pA, pB, 0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }

    const vesselPts = [
        [0, L.drumBotY - 0.18 * S],
        [L.rTank * 0.34, L.drumBotY - 0.16 * S],
        [L.rTank * 0.72, L.drumBotY - 0.09 * S],
        [L.rTank * 0.94, L.drumBotY - 0.02 * S],
        [L.rTank, L.drumBotY + 0.05 * S],
        [L.rTank, L.drumTopY - 0.05 * S],
        [L.rTank * 0.94, L.drumTopY + 0.03 * S],
        [L.rTank * 0.74, L.drumTopY + L.domeH * 0.58],
        [L.rTank * 0.42, L.drumTopY + L.domeH * 0.88],
        [L.rTank * 0.22, L.crownTopY],
        [0, L.crownTopY]
    ];
    const vesselMesh = markNamedPart(makeMesh(
        'tank_pressure_vessel',
        makeLatheProfile(vesselPts, 28, null, 38),
        matShell
    ));
    animGroup.add(vesselMesh);

    const bandGeo = makeLatheProfile([
        [L.rTank - 0.012 * S, -0.042 * S],
        [L.rTank + 0.034 * S, -0.042 * S],
        [L.rTank + 0.042 * S, -0.028 * S],
        [L.rTank + 0.042 * S, 0.028 * S],
        [L.rTank + 0.034 * S, 0.042 * S],
        [L.rTank - 0.012 * S, 0.042 * S]
    ], 28);
    for (let b = 0; b < L.bandCount; b++) {
        const u = (b + 0.5) / L.bandCount;
        const yBand = L.drumBotY + 0.09 * S + u * (L.drumH - 0.18 * S);
        const band = makeMesh(`tank_girth_band_${b + 1}`, bandGeo, matHardware);
        band.position.set(0, yBand, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const sumpGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.05 * S],
        [0.19 * S, 0.07 * S],
        [0.19 * S, L.drumBotY - L.baseH - 0.04 * S],
        [0.26 * S, L.drumBotY - L.baseH],
        [0, L.drumBotY - L.baseH]
    ], 16);
    const sumpHub = markNamedPart(makeMesh('tank_sump_manifold', sumpGeo, matFrame));
    sumpHub.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(sumpHub);
    sumpGeo.dispose();

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 0.82, 0],
        [L.rPipe * 0.82, L.portX - 0.22 * S],
        [L.rPipe * 1.28, L.portX - 0.22 * S],
        [L.rPipe * 1.28, L.portX - 0.16 * S],
        [L.rPipe * 0.96, L.portX - 0.16 * S],
        [L.rPipe * 0.96, L.portX - 0.10 * S],
        [0, L.portX - 0.10 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const pipe = markNamedPart(makeMesh(`tank_pipe_port_${sgn > 0 ? 'b' : 'a'}`, pipeFlangeGeo, matFrame));
        pipe.rotation.z = -sgn * Math.PI * 0.5;
        pipe.position.set(sgn * 0.12 * S, L.manifoldY, 0);
        animGroup.add(pipe);

        const collar = makeMesh(`tank_pipe_collar_${sgn > 0 ? 'b' : 'a'}`, new THREE.TorusGeometry(L.rPipe * 1.02, 0.018 * S, 8, 16), matHardware);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * (L.portX - 0.12 * S), L.manifoldY, 0);
        animGroup.add(collar);
    }
    pipeFlangeGeo.dispose();

    const sightH = L.sightTopY - L.sightBotY;
    const sightZ = L.rTank + 0.068 * S;
    const sightMidY = (L.sightBotY + L.sightTopY) * 0.5;
    const rGlass = 0.056 * S;

    const sightBackplate = markNamedPart(makeMesh(
        'tank_sight_housing',
        makeRoundedBox(0.16 * S, sightH + 0.10 * S, 0.06 * S, 0.014 * S, 2, 2.5),
        matFrame
    ));
    sightBackplate.position.set(0, sightMidY, L.rTank + 0.015 * S);
    animGroup.add(sightBackplate);

    const sightCapGeo = makeLatheProfile([
        [0, 0],
        [rGlass * 1.38, 0],
        [rGlass * 1.38, 0.055 * S],
        [rGlass * 1.08, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    const sightBotCap = makeMesh('tank_sight_cap_bot', sightCapGeo, matHardware);
    sightBotCap.position.set(0, L.sightBotY - 0.03 * S, sightZ);
    const sightTopCap = makeMesh('tank_sight_cap_top', sightCapGeo, matHardware);
    sightTopCap.rotation.x = Math.PI;
    sightTopCap.position.set(0, L.sightTopY + 0.03 * S, sightZ);
    animGroup.add(sightBotCap, sightTopCap);
    sightCapGeo.dispose();

    const glassGeo = makeLatheProfile([
        [rGlass * 0.88, 0],
        [rGlass, 0],
        [rGlass, sightH],
        [rGlass * 0.88, sightH]
    ], 16);
    const sightGlass = markNamedPart(makeMesh('tank_sight_glass', glassGeo, matGlass, false));
    sightGlass.position.set(0, L.sightBotY, sightZ);
    animGroup.add(sightGlass);
    glassGeo.dispose();

    const fillH = sightH * 0.68;
    const liquidGeo = makeLatheProfile([
        [0, 0],
        [rGlass * 0.72, 0],
        [rGlass * 0.72, fillH],
        [0, fillH]
    ], 14);
    const sightLiquid = markNamedPart(makeMesh('tank_sight_liquid', liquidGeo, matGlow, false));
    sightLiquid.position.set(0, L.sightBotY + 0.012 * S, sightZ);
    animGroup.add(sightLiquid);
    liquidGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tank_sight_guard_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.068 * S, L.sightBotY, sightZ + 0.015 * S],
            [sx * 0.068 * S, L.sightTopY, sightZ + 0.015 * S],
            0.010 * S,
            matHardware,
            { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const stencilPlate = markNamedPart(makeMesh(
        'tank_id_plate',
        makeRoundedBox(0.42 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matFrame
    ));
    stencilPlate.position.set(0.32 * S, L.drumBotY + L.drumH * 0.42, L.rTank * 0.89);
    stencilPlate.rotation.y = 0.48;
    animGroup.add(stencilPlate);
    mountSurfaceDecal('tank_id_stencil', stencilPlate, matStencilDecal, [0.37 * S, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: stencilPlate
    });

    const valveMountPos = [0.24 * S, L.manifoldY + 0.06 * S, 0.56 * S];
    const valveBlock = markNamedPart(makeMesh(
        'tank_valve_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    valveBlock.position.set(valveMountPos[0], valveMountPos[1], valveMountPos[2] - 0.16 * S);
    animGroup.add(valveBlock);

    makeStrutBetween(
        'tank_valve_feed_pipe',
        [0.08 * S, L.manifoldY, 0.08 * S],
        [valveMountPos[0], valveMountPos[1], valveMountPos[2] - 0.18 * S],
        0.055 * S,
        matFrame,
        { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
    );

    const gaugePod = markNamedPart(makeMesh(
        'tank_pressure_gauge_pod',
        makeLatheProfile([
            [0, -0.05 * S],
            [L.rGauge, -0.05 * S],
            [L.rGauge, 0.045 * S],
            [L.rGauge * 0.90, 0.052 * S],
            [0, 0.052 * S]
        ], 18),
        matHardware
    ));
    gaugePod.rotation.x = Math.PI * 0.5;
    gaugePod.position.set(-0.26 * S, L.drumBotY + 0.18 * S, L.rTank + 0.015 * S);
    animGroup.add(gaugePod);

    makeStrutBetween(
        'tank_gauge_stem',
        [-0.26 * S, L.drumBotY + 0.18 * S, L.rTank - 0.08 * S],
        [-0.26 * S, L.drumBotY + 0.18 * S, L.rTank + 0.01 * S],
        0.028 * S,
        matFrame,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugeRim = makeMesh('tank_gauge_bezel', new THREE.TorusGeometry(L.rGauge * 0.94, 0.014 * S, 8, 20), matHardware);
    gaugeRim.position.set(-0.26 * S, L.drumBotY + 0.18 * S, L.rTank + 0.066 * S);
    animGroup.add(gaugeRim);

    mountSurfaceDecal('tank_pressure_dial', gaugePod, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: gaugePod
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [valveMountPos[0], valveMountPos[1], valveMountPos[2] + 0.06 * S], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));

    const valveStemGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.028 * S, -0.09 * S],
        [0.028 * S, 0.028 * S],
        [0.042 * S, 0.028 * S],
        [0.042 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 10);
    valveStemGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('tank_valve_hub', valveStemGeo, matHardware));
    valveStemGeo.dispose();

    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 18);
    gearPivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', valveRimGeo, matValveZ)));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.90, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (let sp = 0; sp < 2; sp++) {
        const spoke = makeMesh(`tank_valve_spoke_${sp + 1}`, valveSpokeGeo, matValveZ);
        spoke.rotation.z = sp * Math.PI * 0.5;
        gearPivot.add(spoke);
    }
    valveSpokeGeo.dispose();

    const crownFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.045 * S],
        [0.16 * S, 0.065 * S],
        [0.16 * S, 0.145 * S],
        [0, 0.145 * S]
    ], 18);
    const crownFlange = markNamedPart(makeMesh('tank_crown_flange', crownFlangeGeo, matFrame));
    crownFlange.position.set(0, L.crownTopY - 0.03 * S, 0);
    animGroup.add(crownFlange);
    crownFlangeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.095 * S, -0.05 * S],
        [0.105 * S, 0.02 * S],
        [0.08 * S, 0.075 * S],
        [0.035 * S, 0.10 * S],
        [0, 0.105 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('tank_rotor_hub', rotorHubGeo, matRotorY)));
    rotorHubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor * 0.82, 0.075 * S, 0.024 * S, 0.007 * S, 1, 2.5));
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotorY);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.52), 0.015 * S, Math.sin(ang) * (L.rRotor * 0.52));
        blade.rotation.y = -ang;
        blade.rotation.x = 0.34;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.94, 0.018 * S, 8, 22);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('tank_rotor_shroud_ring', rotorRingGeo, matRotorY));
    rotorRingGeo.dispose();

    const manwayGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.24 * S, -0.04 * S],
        [0.24 * S, 0.035 * S],
        [0.20 * S, 0.065 * S],
        [0.11 * S, 0.082 * S],
        [0, 0.085 * S]
    ], 18);
    const manway = markNamedPart(makeMesh('tank_rear_manway', manwayGeo, matFrame));
    manway.rotation.x = -Math.PI * 0.5;
    manway.position.set(0, L.drumBotY + L.drumH * 0.34, -(L.rTank - 0.01 * S));
    animGroup.add(manway);
    manwayGeo.dispose();

    const manwayBoltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.030 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const mb = makeMesh(`tank_manway_bolt_${i + 1}`, manwayBoltGeo, matHardware);
        mb.position.set(
            Math.cos(ang) * 0.195 * S,
            L.drumBotY + L.drumH * 0.34 + Math.sin(ang) * 0.195 * S,
            -(L.rTank + 0.042 * S)
        );
        animGroup.add(mb);
    }
    manwayBoltGeo.dispose();

    const bypassPts = [
        [0.24 * S, L.drumTopY + L.domeH * 0.42, -(L.rTank * 0.68)],
        [0.34 * S, L.drumTopY + L.domeH * 0.36, -(L.rTank + 0.12 * S)],
        [0.34 * S, L.drumBotY + L.drumH * 0.50, -(L.rTank + 0.14 * S)],
        [0.34 * S, L.baseH + 0.24 * S, -(L.rTank + 0.14 * S)],
        [0.34 * S, L.baseH + 0.02 * S, -(L.rTank + 0.14 * S)]
    ];
    const bypassPipe = markNamedPart(makeMesh(
        'tank_rear_bypass_pipe',
        makeTaperedTube(bypassPts, 0.042 * S, 20, 10, { capEnds: true }),
        matFrame
    ));
    animGroup.add(bypassPipe);

    for (const frac of [0.28, 0.72]) {
        const cy = L.drumBotY + L.drumH * frac;
        makeStrutBetween(
            `tank_bypass_clamp_${frac < 0.5 ? 'low' : 'high'}`,
            [0.30 * S, cy, -(L.rTank - 0.04 * S)],
            [0.34 * S, cy, -(L.rTank + 0.14 * S)],
            0.024 * S,
            matHardware,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const beaconX = 0.44 * S;
    const beaconZ = -0.34 * S;
    const beaconY = L.drumTopY + L.domeH * 0.42;
    const beaconPost = makeMesh(
        'tank_beacon_mast',
        makeLatheProfile([
            [0, 0],
            [0.055 * S, 0],
            [0.042 * S, 0.05 * S],
            [0.032 * S, 0.34 * S],
            [0.068 * S, 0.36 * S],
            [0.068 * S, 0.40 * S],
            [0, 0.40 * S]
        ], 12),
        matFrame
    );
    beaconPost.position.set(beaconX, beaconY - 0.04 * S, beaconZ);
    const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matGlow, false));
    beaconDome.position.set(beaconX, beaconY + 0.40 * S, beaconZ);
    animGroup.add(beaconPost, beaconDome);

    if (hasCatwalkLadder) {
        const ladX = -(L.rTank + 0.11 * S);
        const ladZ0 = 0.20 * S;
        const ladTopY = L.drumTopY + 0.28 * S;
        const ladBotY = L.baseH;
        const railSpanZ = 0.15 * S;

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tank_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
                [ladX, ladBotY, ladZ0 + sz * railSpanZ],
                [ladX, ladTopY, ladZ0 + sz * railSpanZ],
                0.018 * S,
                matSafety,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const rungCount = Math.max(5, Math.round((ladTopY - ladBotY) / (0.28 * S)));
        for (let r = 0; r < rungCount; r++) {
            const ry = ladBotY + 0.18 * S + (r / Math.max(1, rungCount - 1)) * (ladTopY - ladBotY - 0.30 * S);
            makeStrutBetween(
                `tank_ladder_rung_${r + 1}`,
                [ladX, ry, ladZ0 - railSpanZ],
                [ladX, ry, ladZ0 + railSpanZ],
                0.012 * S,
                matHardware,
                { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
            );
        }

        for (const frac of [0.22, 0.78]) {
            const by = L.drumBotY + L.drumH * frac;
            makeStrutBetween(
                `tank_ladder_bracket_${frac < 0.5 ? 'low' : 'high'}`,
                [-(L.rTank - 0.03 * S), by, ladZ0],
                [ladX, by, ladZ0],
                0.020 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }

        const catwalkDeckGeo = makeLatheProfile([
            [L.rTank * 0.88, -0.028 * S],
            [L.rCatwalk, -0.028 * S],
            [L.rCatwalk, 0.028 * S],
            [L.rTank * 0.88, 0.028 * S]
        ], 24);
        const catwalkDeck = markNamedPart(makeMesh('tank_top_catwalk', catwalkDeckGeo, matFrame));
        catwalkDeck.position.set(0, L.drumTopY + 0.01 * S, 0);
        animGroup.add(catwalkDeck);
        catwalkDeckGeo.dispose();

        const railTopGeo = new THREE.TorusGeometry(L.rCatwalk - 0.02 * S, 0.016 * S, 8, 28);
        railTopGeo.rotateX(Math.PI * 0.5);
        const railTop = markNamedPart(makeMesh('tank_catwalk_handrail', railTopGeo, matSafety));
        railTop.position.set(0, L.drumTopY + 0.34 * S, 0);
        animGroup.add(railTop);
        railTopGeo.dispose();

        for (let p = 0; p < 8; p++) {
            const ang = (p / 8) * Math.PI * 2 + 0.22;
            const px = Math.cos(ang) * (L.rCatwalk - 0.02 * S);
            const pz = Math.sin(ang) * (L.rCatwalk - 0.02 * S);
            makeStrutBetween(
                `tank_catwalk_post_${p + 1}`,
                [px, L.drumTopY + 0.01 * S, pz],
                [px, L.drumTopY + 0.34 * S, pz],
                0.014 * S,
                matSafety,
                { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
        }
    } else {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.048 * S, 0.014 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`tank_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matSafety);
            lug.position.set(sgn * (L.rTank * 0.72), L.drumTopY + L.domeH * 0.45, 0);
            lug.rotation.z = -sgn * 0.38;
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.portX, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.manifoldY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_tank_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(vesselMesh, { name: 'col_tank_vessel', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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