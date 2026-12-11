// Asset: industrial_reel_spool | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'industrial_reel_spool',
    name: 'Industrial Cable Reel Spool',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cable_spool', 'pipe_ports'],
    sceneTags: ['reel', 'spool', 'cable', 'winch', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'factory_steel', 'copper_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spoolRadius: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.58, step: 0.05 },
        cableCoils: { type: 'number', group: 'structure', default: 9, min: 5, max: 13, step: 2 },
        hasCrankDrive: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Reel',
            values: { colorway: 'hazard_amber', accentColor: '', spoolRadius: 0.48, cableCoils: 9, hasCrankDrive: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Spool',
            values: { colorway: 'factory_steel', accentColor: '', spoolRadius: 0.38, cableCoils: 5, hasCrankDrive: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Foundry Drum',
            values: { colorway: 'copper_foundry', accentColor: '', spoolRadius: 0.58, cableCoils: 13, hasCrankDrive: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Reel',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', spoolRadius: 0.48, cableCoils: 11, hasCrankDrive: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Motorized Steel Spool',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', spoolRadius: 0.53, cableCoils: 7, hasCrankDrive: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_cable_winch', 'factory_junction_box', 'heavy_pipe_manifold', 'workshop_tool_trolley'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'factory_steel', 'copper_foundry'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spoolRadius = clamp(options.spoolRadius, 0.38, 0.58, 0.48);
    const cableCoils = clampInt(options.cableCoils, 5, 13, 9);
    const hasCrankDrive = options.hasCrankDrive !== undefined ? Boolean(options.hasCrankDrive) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spoolRadius, cableCoils, hasCrankDrive, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { frame: '#D9822B', flange: '#3A414A', cable: '#262B33', brass: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        factory_steel: { frame: '#4A5564', flange: '#B8C4D0', cable: '#2E3A46', brass: '#C8A45D', base: '#20242C', glow: '#00E5FF' },
        copper_foundry: { frame: '#3C444D', flange: '#8A4F38', cable: '#B86B3B', brass: '#E0AE56', base: '#23272D', glow: '#FF6B35' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rFlange = spoolRadius * S;
    const padH = 0.055 * S;
    const railH = 0.095 * S;
    const railTopY = padH + railH;
    const drumW = 0.62 * S;
    const flangeT = 0.048 * S;
    const standT = 0.075 * S;
    const standX = drumW * 0.5 + flangeT + 0.085 * S;
    const drumZ = -0.05 * S;
    const axleY = railTopY + rFlange + 0.09 * S;
    const baseD = Math.max(0.98 * S, rFlange * 2.12 + 0.30 * S);
    const baseW = standX * 2 + 0.34 * S;

    const L = strictLayout({
        S,
        rFlange,
        rCore: rFlange * 0.46,
        rCable: 0.026 * S,
        rAxle: 0.052 * S,
        rRatchet: 0.165 * S,
        padH,
        railH,
        railTopY,
        drumW,
        flangeT,
        standT,
        standX,
        drumZ,
        axleY,
        baseD,
        baseW,
        fairleadZ: drumZ + rFlange + 0.13 * S,
        rearBarZ: drumZ - rFlange - 0.09 * S,
        motorX: -(standX + standT * 0.5 + 0.145 * S)
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBase = makeMat('mat_reel_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matFrame = makeMat('mat_reel_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFlange = makeMat('mat_reel_flange', 'secondary_trim', {
        color: pal.flange, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCable = makeMat('mat_reel_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.72, metalness: 0.06, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matCableStatic = makeMat('mat_reel_cable_static', 'cloth_accent', {
        color: pal.cable, roughness: 0.72, metalness: 0.06, microKind: 'rubber'
    });
    const matBrassStatic = makeMat('mat_reel_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassSpin = makeMat('mat_reel_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_reel_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matGrip = makeMat('mat_reel_grip', 'secondary_trim', {
        color: '#2B3038', roughness: 0.76, metalness: 0.04, microKind: 'knurled_grip', aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_reel_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_reel_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF5252' : '#9AA6B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kN', cx, cy + h * 0.27, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_reel_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E24';
        for (let i = -4; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 16, h);
            ctx2d.lineTo(i * 44 - 38, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TENSION REEL', w * 0.5, h * 0.5, w * 0.68);
    }, { width: 256, height: 96, transparent: false, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reel_frame) matByName.mat_reel_frame.color.set(p.frame);
        if (matByName.mat_reel_flange) matByName.mat_reel_flange.color.set(p.flange);
        if (matByName.mat_reel_cable) matByName.mat_reel_cable.color.set(p.cable);
        if (matByName.mat_reel_cable_static) matByName.mat_reel_cable_static.color.set(p.cable);
        if (matByName.mat_reel_brass_static) matByName.mat_reel_brass_static.color.set(p.brass);
        if (matByName.mat_reel_brass_spin) matByName.mat_reel_brass_spin.color.set(p.brass);
        if (matByName.mat_reel_beacon) {
            matByName.mat_reel_beacon.color.set(g);
            setDayEmissive(matByName.mat_reel_beacon, g, 0.30);
            setNightEmissive(matByName.mat_reel_beacon, g, 1.55);
        }
        if (matByName.mat_reel_gauge) {
            setDayEmissive(matByName.mat_reel_gauge, g, 0.22);
            setNightEmissive(matByName.mat_reel_gauge, g, 1.20);
        }
    });

    // 1. Skid Base, Rails & Corner Anchor Feet
    const basePad = markNamedPart(makeMesh('reel_base_pad', makeRoundedBox(L.baseW, L.padH, L.baseD, 0.018 * S, 2, smooth), matBase));
    basePad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(basePad);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.railH, L.baseD - 0.06 * S, 0.016 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`reel_skid_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame));
        rail.position.set(sgn * L.standX, L.padH + L.railH * 0.5 - 0.008 * S, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standX * 2 - 0.11 * S, L.railH - 0.016 * S, 0.11 * S, 0.014 * S, 2, smooth));
    const frontCross = markNamedPart(makeMesh('reel_front_crossbeam', crossBeamGeo, matFrame));
    frontCross.position.set(0, L.padH + (L.railH - 0.016 * S) * 0.5, L.baseD * 0.5 - 0.11 * S);
    const rearCross = markNamedPart(makeMesh('reel_rear_crossbeam', crossBeamGeo, matFrame));
    rearCross.position.set(0, L.padH + (L.railH - 0.016 * S) * 0.5, -(L.baseD * 0.5 - 0.11 * S));
    animGroup.add(frontCross, rearCross);
    crossBeamGeo.dispose();

    mountSurfaceDecal('reel_rear_hazard_plate', rearCross, matHazard, [0.44 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const footGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.baseW * 0.5 - 0.08 * S);
            const fz = sz * (L.baseD * 0.5 - 0.09 * S);
            const foot = makeMesh(`reel_anchor_foot_${tag}`, footGeo, matFrame);
            foot.position.set(fx, L.padH + 0.012 * S, fz);
            const bolt = makeMesh(`reel_anchor_bolt_${tag}`, boltGeo, matBrassStatic);
            bolt.position.set(fx, L.padH + 0.024 * S, fz);
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Twin A-Frame Stanchions & Pillow-Block Bearings
    const standH = L.axleY - L.railTopY + 0.05 * S;
    const halfFootZ = Math.min(L.baseD * 0.36, L.rFlange * 0.78);
    const aFramePts = [
        [-halfFootZ, 0],
        [halfFootZ, 0],
        [0.10 * S, standH],
        [-0.10 * S, standH]
    ];
    const aFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, L.standT, 0.014 * S, {
        axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2
    }));
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standT + 0.035 * S, 0.14 * S, 0.19 * S, 0.022 * S, 2, smooth));
    const capBoltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0, 0.026 * S]], 6);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`reel_stanchion_${side}`, aFrameGeo, matFrame));
        stanchion.position.set(sgn * L.standX, L.railTopY - 0.015 * S, L.drumZ);
        const pillow = markNamedPart(makeMesh(`reel_pillow_block_${side}`, pillowGeo, matFrame));
        pillow.position.set(sgn * L.standX, L.axleY, L.drumZ);
        animGroup.add(stanchion, pillow);
        for (const bz of [-1, 1]) {
            const cb = makeMesh(`reel_pillow_bolt_${side}_${bz > 0 ? 'f' : 'b'}`, capBoltGeo, matBrassStatic);
            cb.position.set(sgn * L.standX, L.axleY + 0.068 * S, L.drumZ + bz * 0.055 * S);
            animGroup.add(cb);
        }
    }
    aFrameGeo.dispose();
    pillowGeo.dispose();
    capBoltGeo.dispose();

    const rearTie = makeStrutBetween(
        'reel_rear_tie_bar',
        [-L.standX, L.railTopY + standH * 0.56, L.rearBarZ],
        [L.standX, L.railTopY + standH * 0.56, L.rearBarZ],
        0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(rearTie);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `reel_rear_gusset_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.standX, L.railTopY + standH * 0.56, L.drumZ - 0.05 * S],
            [sgn * L.standX, L.railTopY + standH * 0.56, L.rearBarZ],
            0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Front Fairlead Cable Guide & Exiting Cable Tail
    const fairleadH = 0.24 * S;
    const flBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, fairleadH, 0.095 * S, 0.010 * S, 2, smooth));
    const flHalfW = 0.22 * S;
    for (const sgn of [-1, 1]) {
        const fb = makeMesh(`reel_fairlead_bracket_${sgn > 0 ? 'l' : 'r'}`, flBracketGeo, matFrame);
        fb.position.set(sgn * flHalfW, L.railTopY + fairleadH * 0.5 - 0.016 * S, L.fairleadZ);
        animGroup.add(fb);
    }
    flBracketGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -flHalfW], [0.028 * S, -flHalfW], [0.028 * S, flHalfW], [0, flHalfW]
    ], 12);
    rollerGeo.rotateZ(-Math.PI * 0.5);
    const rollerBotY = L.railTopY + 0.08 * S;
    const rollerTopY = L.railTopY + 0.175 * S;
    const rBot = makeMesh('reel_fairlead_roller_bot', rollerGeo, matChrome);
    rBot.position.set(0, rollerBotY, L.fairleadZ);
    const rTop = makeMesh('reel_fairlead_roller_top', rollerGeo, matChrome);
    rTop.position.set(0, rollerTopY, L.fairleadZ);
    animGroup.add(rBot, rTop);
    rollerGeo.dispose();

    const exitY = (rollerBotY + rollerTopY) * 0.5;
    const tailPts = [
        [0, L.axleY - L.rCore - L.rCable * 1.6, L.drumZ + L.rCore * 0.6],
        [0, exitY + 0.01 * S, L.fairleadZ - 0.06 * S],
        [0, exitY, L.fairleadZ + 0.06 * S],
        [0.02 * S, L.padH + 0.055 * S, L.fairleadZ + 0.19 * S]
    ];
    const exitCable = markNamedPart(makeMesh('reel_exit_cable', makeTaperedTube(tailPts, L.rCable, 16, 10), matCableStatic));
    animGroup.add(exitCable);

    const plugGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.095 * S], [0.026 * S, 0.115 * S], [0, 0.115 * S]
    ], 12);
    plugGeo.rotateX(Math.PI * 0.5);
    const coupler = markNamedPart(makeMesh('reel_cable_coupler', plugGeo, matBrassStatic));
    coupler.position.set(0.02 * S, L.padH + 0.055 * S, L.fairleadZ + 0.175 * S);
    coupler.rotation.x = 0.22;
    animGroup.add(coupler);
    plugGeo.dispose();

    // 4. Rotary Spool Drum Assembly (rotor_pivot, X-axis continuous spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleHalfLen = L.standX + (hasCrankDrive ? 0.19 * S : 0.09 * S);
    const axleGeo = makeLatheProfile([
        [0, -L.standX - 0.09 * S], [L.rAxle * 0.85, -L.standX - 0.09 * S],
        [L.rAxle, -L.standX - 0.06 * S], [L.rAxle, axleHalfLen - 0.03 * S],
        [L.rAxle * 0.85, axleHalfLen], [0, axleHalfLen]
    ], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('reel_axle_shaft', axleGeo, matChrome)));
    axleGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, -L.drumW * 0.52], [L.rCore, -L.drumW * 0.52], [L.rCore, L.drumW * 0.52], [0, L.drumW * 0.52]
    ], 18);
    coreGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('reel_drum_core', coreGeo, matFlange)));
    coreGeo.dispose();

    const halfFT = L.flangeT * 0.5;
    const flangeGeo = makeLatheProfile([
        [0, -halfFT],
        [L.rFlange * 0.88, -halfFT],
        [L.rFlange, -halfFT * 0.85],
        [L.rFlange, halfFT * 0.85],
        [L.rFlange * 0.90, halfFT],
        [L.rFlange * 0.82, halfFT * 0.55],
        [L.rCore * 0.95, halfFT * 0.55],
        [L.rCore * 0.85, halfFT * 1.25],
        [0, halfFT * 1.25]
    ], 24);
    flangeGeo.rotateZ(-Math.PI * 0.5);

    const ribLen = L.rFlange * 0.52;
    const ribGeo = makeRoundedBox(0.024 * S, ribLen, 0.034 * S, 0.006 * S, 1, 2.5);
    const hubBoltGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.022 * S], [0, 0.026 * S]], 6);
    hubBoltGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.drumW * 0.5 + halfFT);
        const flange = markNamedPart(makeMesh(`reel_flange_${side}`, flangeGeo, matFlange));
        flange.position.set(fx, 0, 0);
        if (sgn < 0) flange.rotation.y = Math.PI;
        rotorPivot.add(flange);

        const outerX = sgn * (L.drumW * 0.5 + L.flangeT * 0.82);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const rMid = L.rCore * 0.82 + ribLen * 0.45;
            const rib = makeMesh(`reel_flange_rib_${side}_${i + 1}`, ribGeo, matFlange);
            rib.position.set(outerX, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
            rib.rotation.x = ang;
            rotorPivot.add(rib);

            const rBoltRing = L.rCore * 0.62;
            const hb = makeMesh(`reel_hub_bolt_${side}_${i + 1}`, hubBoltGeo, matBrassSpin);
            hb.position.set(sgn * (L.drumW * 0.5 + L.flangeT * 1.05), Math.cos(ang) * rBoltRing, Math.sin(ang) * rBoltRing);
            if (sgn < 0) hb.rotation.y = Math.PI;
            rotorPivot.add(hb);
        }
    }
    flangeGeo.dispose();
    ribGeo.dispose();
    hubBoltGeo.dispose();

    // Wound Cable Coil Layers (driven by cableCoils structure knob)
    const innerLayerR = L.rCore + L.rCable * 0.92;
    const innerWrapGeo = makeLatheProfile([
        [0, -L.drumW * 0.48], [innerLayerR + L.rCable * 0.7, -L.drumW * 0.48],
        [innerLayerR + L.rCable * 0.7, L.drumW * 0.48], [0, L.drumW * 0.48]
    ], 20);
    innerWrapGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('reel_cable_inner_layer', innerWrapGeo, matCable)));
    innerWrapGeo.dispose();

    const outerCoilR = innerLayerR + L.rCable * 1.45;
    const coilSpanW = L.drumW - L.rCable * 2.4;
    const coilTubeR = Math.min(L.rCable, (coilSpanW / Math.max(cableCoils, 1)) * 0.54);
    const coilGeo = new THREE.TorusGeometry(outerCoilR, coilTubeR, 8, 22);
    coilGeo.rotateY(Math.PI * 0.5);
    for (let c = 0; c < cableCoils; c++) {
        const t = cableCoils === 1 ? 0.5 : c / (cableCoils - 1);
        const cx = -coilSpanW * 0.5 + t * coilSpanW;
        const coil = makeMesh(`reel_cable_coil_${c + 1}`, coilGeo, matCable);
        coil.position.set(cx, 0, 0);
        rotorPivot.add(coil);
    }
    coilGeo.dispose();

    // 5. Optional Side Crank Drive & Ratchet Gear (hasCrankDrive structure knob)
    if (hasCrankDrive) {
        const ratchetX = L.standX + L.standT * 0.5 + 0.055 * S;
        const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(12, L.rRatchet, L.rRatchet * 0.79, 0.46),
            0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
        ));
        const ratchetGear = markNamedPart(makeMesh('reel_ratchet_gear', ratchetGeo, matBrassSpin));
        ratchetGear.position.set(ratchetX, 0, 0);
        rotorPivot.add(ratchetGear);
        ratchetGeo.dispose();

        const crankX = ratchetX + 0.068 * S;
        const crankLen = 0.25 * S;
        const crankArm = markNamedPart(makeMesh('reel_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, crankLen + 0.06 * S, 0.062 * S, 0.012 * S, 2, smooth)), matFrame));
        crankArm.position.set(crankX, crankLen * 0.42, 0);
        rotorPivot.add(crankArm);

        const handleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.028 * S, 0.02 * S], [0.030 * S, 0.13 * S], [0.022 * S, 0.155 * S], [0, 0.155 * S]
        ], 12);
        handleGeo.rotateZ(-Math.PI * 0.5);
        const crankGrip = markNamedPart(makeMesh('reel_crank_grip', handleGeo, matGrip));
        crankGrip.position.set(crankX + 0.014 * S, crankLen * 0.84, 0);
        rotorPivot.add(crankGrip);
        handleGeo.dispose();

        // Stationary Ratchet Pawl mounted on +X stanchion
        const pawl = makeMesh('reel_ratchet_pawl', makeRoundedBox(0.036 * S, 0.045 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrassStatic);
        pawl.position.set(ratchetX, L.axleY + L.rRatchet + 0.022 * S, -0.02 * S);
        pawl.rotation.x = 0.22;
        animGroup.add(pawl);
    }

    // 6. Asymmetric Side Motor/Telemetry Box, Tension Gauge, Cooling Fins & Status Beacon (-X side)
    const boxW = 0.22 * S;
    const boxH = 0.34 * S;
    const boxD = 0.30 * S;
    const motorBox = markNamedPart(makeMesh('reel_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.026 * S, 2, smooth)), matFrame));
    motorBox.position.set(L.motorX, L.axleY - 0.02 * S, L.drumZ);
    animGroup.add(motorBox);

    mountSurfaceDecal('reel_tension_gauge', motorBox, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.084 * S, 0.011 * S, 8, 18);
    const gaugeRim = makeMesh('reel_gauge_bezel', gaugeRimGeo, matBrassStatic);
    gaugeRim.position.set(L.motorX, L.axleY - 0.02 * S, L.drumZ + boxD * 0.5 + 0.004 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const finGeo = makeRoundedBox(boxW * 0.72, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`reel_motor_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(L.motorX, L.axleY - 0.11 * S + f * 0.085 * S, L.drumZ - boxD * 0.5 - 0.014 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const beaconBase = makeMesh('reel_beacon_base', makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
    ], 12), matBrassStatic);
    beaconBase.position.set(L.motorX, L.axleY - 0.02 * S + boxH * 0.5 - 0.008 * S, L.drumZ);
    const beaconDome = markNamedPart(makeMesh('reel_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
    beaconDome.position.set(L.motorX, L.axleY - 0.02 * S + boxH * 0.5 + 0.042 * S, L.drumZ);
    animGroup.add(beaconBase, beaconDome);

    // Flanged Conduit Pipe Ports (port_a on -X motor box, port_b on rear junction)
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.028 * S], [0.068 * S, 0.028 * S], [0.068 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    const portA = makeMesh('reel_pipe_port_a', pipeFlangeGeo, matBrassStatic);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(L.motorX - boxW * 0.5 + 0.01 * S, L.axleY - 0.06 * S, L.drumZ);
    const portB = makeMesh('reel_pipe_port_b', pipeFlangeGeo, matBrassStatic);
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(L.motorX, L.railTopY + 0.08 * S, L.drumZ - boxD * 0.5 + 0.01 * S);
    animGroup.add(portA, portB);
    pipeFlangeGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.motorX - boxW * 0.5 - 0.075 * S, L.axleY - 0.06 * S, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.motorX, L.railTopY + 0.08 * S, L.drumZ - boxD * 0.5 - 0.075 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_reel_spool_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_reel_drum', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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