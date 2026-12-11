// Asset: diesel_backup_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial sound-attenuated diesel genset (16C_precision_machinery · rotary_mechanism)
// Hero Features: Spinning Z-axis radiator cooling fan, recessed service bays, 512px telemetry console, roof silencer + hinged rain-flap, optional bunded fuel skid.

export const meta = {
    id: 'diesel_backup_generator',
    name: 'Diesel Backup Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_backup', 'control_panel'],
    sceneTags: ['generator', 'diesel', 'backup', 'power', 'factory', 'industrial', 'machinery', 'emergency'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_yellow', options: ['caterpillar_yellow', 'emergency_red', 'industrial_slate', 'military_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasExhaustSilencer: { type: 'boolean', group: 'structure', default: true },
        hasFuelSkidTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'CAT Yellow Standby', values: { colorway: 'caterpillar_yellow', accentColor: '', bladeCount: 6, hasExhaustSilencer: true, hasFuelSkidTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Skid Unit', values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 4, hasExhaustSilencer: false, hasFuelSkidTank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 500kVA Red', values: { colorway: 'emergency_red', accentColor: '', bladeCount: 8, hasExhaustSilencer: true, hasFuelSkidTank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Auto-Start Active', values: { colorway: 'caterpillar_yellow', accentColor: '#00E5FF', bladeCount: 6, hasExhaustSilencer: true, hasFuelSkidTank: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Field Olive Open-Skid', values: { colorway: 'military_olive', accentColor: '#FF9E2C', bladeCount: 5, hasExhaustSilencer: true, hasFuelSkidTank: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_transformer_bank', 'heavy_fuel_storage_tank', 'factory_switchgear_cabinet', 'cooling_tower_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_yellow', 'emergency_red', 'industrial_slate', 'military_olive'], 'caterpillar_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasExhaustSilencer = options.hasExhaustSilencer !== undefined ? Boolean(options.hasExhaustSilencer) : true;
    const hasFuelSkidTank = options.hasFuelSkidTank !== undefined ? Boolean(options.hasFuelSkidTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasExhaustSilencer, hasFuelSkidTank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_yellow: { body: '#E0A11B', trim: '#2E343D', frame: '#232830', exhaust: '#9AA6B4', brass: '#D4A24C', glow: '#FF9E2C' },
        emergency_red: { body: '#C93838', trim: '#2A3038', frame: '#1F242C', exhaust: '#B8C4D0', brass: '#D4A24C', glow: '#FF3B6B' },
        industrial_slate: { body: '#5A6778', trim: '#2C323B', frame: '#1E232A', exhaust: '#AEB9C6', brass: '#C99846', glow: '#00E5FF' },
        military_olive: { body: '#526243', trim: '#2B3028', frame: '#20241E', exhaust: '#8E978B', brass: '#B89146', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padH = 0.045 * S;
    const skidH = 0.14 * S;
    const tankH = hasFuelSkidTank ? 0.24 * S : 0;
    const canopyBaseY = padH + skidH + tankH;
    const canopyW = 1.04 * S;
    const canopyH = 0.88 * S;
    const canopyD = 1.92 * S;
    const roofH = 0.095 * S;
    const roofTopY = canopyBaseY + canopyH + roofH;

    const L = strictLayout({
        S,
        padH,
        skidW: 1.12 * S,
        skidH,
        skidD: 2.12 * S,
        tankW: 1.08 * S,
        tankH,
        tankD: 2.02 * S,
        canopyBaseY,
        canopyW,
        canopyH,
        canopyD,
        roofW: 1.09 * S,
        roofH,
        roofD: 1.98 * S,
        roofTopY,
        fanY: canopyBaseY + canopyH * 0.50,
        fanZ: canopyD * 0.5 + 0.065 * S,
        rFan: 0.29 * S,
        rSilencer: 0.155 * S,
        silencerLen: 0.86 * S,
        silencerX: -0.22 * S,
        silencerY: roofTopY + 0.23 * S,
        silencerZ: -0.14 * S,
        rStack: 0.052 * S,
        stackTopY: roofTopY + 0.62 * S,
        stackZ: -0.44 * S,
        rGauge: 0.068 * S,
        rBeacon: 0.062 * S,
        rFlange: 0.095 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_gen_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gen_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_gen_chrome', 'metal_hardware', {
        color: pal.exhaust, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFan = makeMat('mat_gen_fan', 'metal_hardware', {
        color: '#343A44', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_gen_rubber', 'stone_mineral', {
        color: '#22252A', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matRedStop = makeMat('mat_gen_estop', 'cloth_accent', {
        color: '#D92B2B', roughness: 0.26, metalness: 0.08
    });
    const matBeacon = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_gen_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B425B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#18283A';
        ctx2d.fillRect(24, 24, w - 48, 56);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AUTO READY', 38, 64, w - 76);
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('400V  50.0Hz', 36, 146, w - 72);
        ctx2d.fillStyle = '#93C5FD';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RPM: 1500   LOAD: 72%', 36, 202, w - 72);
        ctx2d.fillStyle = '#1E293B';
        ctx2d.fillRect(36, 230, w - 72, 34);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(40, 234, (w - 80) * 0.72, 26);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('OIL: 4.8 BAR   COOL: 82C', 36, 306, w - 72);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.beginPath(); ctx2d.arc(64, 356, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#F59E0B';
        ctx2d.beginPath(); ctx2d.arc(114, 356, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.beginPath(); ctx2d.arc(164, 356, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_gen_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#EF4444' : '#CBD5E1';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_gen_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x - 12, 46); ctx2d.lineTo(x - 44, 46);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 46); ctx2d.lineTo(x + 32, h - 46);
            ctx2d.lineTo(x - 12, h); ctx2d.lineTo(x - 44, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION · AUTO START', w * 0.5, h * 0.56, w - 36);
        ctx2d.fillStyle = '#F5B82E';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('250 kVA DIESEL GENSET', w * 0.5, h * 0.74, w - 36);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_body) matByName.mat_gen_body.color.set(p.body);
        if (matByName.mat_gen_trim) matByName.mat_gen_trim.color.set(p.trim);
        if (matByName.mat_gen_frame) matByName.mat_gen_frame.color.set(p.frame);
        if (matByName.mat_gen_chrome) matByName.mat_gen_chrome.color.set(p.exhaust);
        if (matByName.mat_gen_brass) matByName.mat_gen_brass.color.set(p.brass);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.65);
        }
        if (matByName.mat_gen_screen) setNightEmissive(matByName.mat_gen_screen, g, 1.35);
        if (matByName.mat_gen_gauge) setNightEmissive(matByName.mat_gen_gauge, g, 0.95);
    });

    // 1. Vibration-Isolator Rubber Pads + Heavy Steel Skid Base
    const padGeo = makeRoundedBox(0.20 * S, L.padH, 0.24 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`gen_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.skidW * 0.40), L.padH * 0.5, sz * (L.skidD * 0.38));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const skidBase = markNamedPart(makeMesh(
        'gen_skid_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    skidBase.position.set(0, L.padH + L.skidH * 0.5, 0);
    animGroup.add(skidBase);

    const pocketGeo = makeRecessedPanel(0.05 * S, 0.095 * S, 0.28 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: '+x' });
    const pocketGeoNeg = makeRecessedPanel(0.05 * S, 0.095 * S, 0.28 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: '-x' });
    for (const sz of [-0.46 * S, 0.46 * S]) {
        const pL = makeMesh(`gen_fork_pocket_l_${sz > 0 ? 'f' : 'b'}`, pocketGeo, matTrim);
        pL.position.set(L.skidW * 0.5 + 0.012 * S, L.padH + L.skidH * 0.5, sz);
        const pR = makeMesh(`gen_fork_pocket_r_${sz > 0 ? 'f' : 'b'}`, pocketGeoNeg, matTrim);
        pR.position.set(-L.skidW * 0.5 - 0.012 * S, L.padH + L.skidH * 0.5, sz);
        animGroup.add(pL, pR);
    }
    pocketGeo.dispose();
    pocketGeoNeg.dispose();

    const anchorGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.035 * S], [0.022 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gen_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.skidW * 0.44), L.padH + L.skidH - 0.006 * S, sz * (L.skidD * 0.46));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    const bumperGeo = makeRoundedBox(0.84 * S, 0.075 * S, 0.08 * S, 0.018 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`gen_skid_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
        bumper.position.set(0, L.padH + L.skidH * 0.52, sz * (L.skidD * 0.5 + 0.022 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // 2. Optional Bunded Sub-Base Diesel Fuel Tank
    if (hasFuelSkidTank) {
        const fuelTank = markNamedPart(makeMesh(
            'gen_fuel_skid_tank',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.028 * S, 2, L.smooth)),
            matTrim
        ));
        fuelTank.position.set(0, L.padH + L.skidH + L.tankH * 0.5 - 0.008 * S, 0);
        animGroup.add(fuelTank);

        const fillNeckGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S],
            [0.048 * S, 0.03 * S], [0.048 * S, 0.12 * S],
            [0.062 * S, 0.12 * S], [0.062 * S, 0.16 * S], [0, 0.16 * S]
        ], 12);
        const fillNeck = markNamedPart(makeMesh('gen_fuel_filler_cap', fillNeckGeo, matBrass));
        fillNeck.rotation.z = Math.PI * 0.36;
        fillNeck.position.set(-L.tankW * 0.5 + 0.015 * S, L.padH + L.skidH + L.tankH * 0.58, 0.54 * S);
        animGroup.add(fillNeck);
        fillNeckGeo.dispose();

        const sightPlate = makeMesh('gen_fuel_sight_bezel', makeRoundedBox(0.032 * S, 0.15 * S, 0.09 * S, 0.008 * S, 1, 2.5), matChrome);
        sightPlate.position.set(-L.tankW * 0.5 - 0.008 * S, L.padH + L.skidH + L.tankH * 0.5, 0.24 * S);
        animGroup.add(sightPlate);
    }

    // 3. Sound-Attenuated Acoustic Canopy & Sloped Rain-Shedding Roof
    const canopy = markNamedPart(makeMesh(
        'gen_main_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.042 * S, 2, L.smooth)),
        matBody
    ));
    canopy.position.set(0, L.canopyBaseY + L.canopyH * 0.5 - 0.010 * S, 0);
    animGroup.add(canopy);

    const roofCap = markNamedPart(makeMesh(
        'gen_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.034 * S, 2, 2.45, 0.94)),
        matTrim
    ));
    roofCap.position.set(0, L.canopyBaseY + L.canopyH + L.roofH * 0.5 - 0.014 * S, 0);
    animGroup.add(roofCap);

    const roofRibGeo = makeRoundedBox(0.86 * S, 0.030 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (const rz of [-0.68 * S, 0.18 * S, 0.68 * S]) {
        const rib = makeMesh(`gen_roof_rib_${rz > 0.3 ? 'f' : rz < -0.3 ? 'b' : 'm'}`, roofRibGeo, matBody);
        rib.position.set(0, L.roofTopY - 0.004 * S, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const liftPedestal = makeMesh('gen_lift_pedestal', makeRoundedBox(0.20 * S, 0.07 * S, 0.26 * S, 0.014 * S, 1, 2.5), matFrame);
    liftPedestal.position.set(0.14 * S, L.roofTopY + 0.025 * S, 0.04 * S);
    const liftRingGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16);
    liftRingGeo.rotateY(Math.PI * 0.5);
    const liftBail = markNamedPart(makeMesh('gen_lifting_bail', liftRingGeo, matChrome));
    liftBail.position.set(0.14 * S, L.roofTopY + 0.11 * S, 0.04 * S);
    animGroup.add(liftPedestal, liftBail);
    liftRingGeo.dispose();

    const fillHatch = makeMesh('gen_coolant_hatch', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.025 * S], [0.085 * S, 0.042 * S], [0, 0.042 * S]], 12), matBrass);
    fillHatch.position.set(0, L.roofTopY - 0.006 * S, 0.78 * S);
    animGroup.add(fillHatch);

    // 4. Front (+Z) Recessed Radiator Shroud & Spinning Cooling Fan (`rotor_pivot`)
    const radShroud = markNamedPart(makeMesh(
        'gen_radiator_shroud',
        makeRecessedPanel(0.76 * S, 0.66 * S, 0.14 * S, 0.068 * S, 0.095 * S, 0.014 * S, { upAxis: '+z' }),
        matTrim
    ));
    radShroud.position.set(0, L.fanY, L.canopyD * 0.5 + 0.045 * S);
    animGroup.add(radShroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'cooling_fan', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const fanHubGeo = makeLatheProfile([
        [0, -0.042 * S], [0.095 * S, -0.042 * S], [0.095 * S, 0.028 * S],
        [0.068 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gen_fan_hub', fanHubGeo, matFan)));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.082 * S, L.rFan * 0.84, 0.018 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeCarrier = new THREE.Group();
        bladeCarrier.name = `gen_fan_blade_arm_${i + 1}`;
        bladeCarrier.rotation.z = ang;
        const blade = makeMesh(`gen_fan_blade_${i + 1}`, bladeGeo, matFan);
        blade.position.set(0, L.rFan * 0.54, 0);
        blade.rotation.y = 0.36;
        bladeCarrier.add(blade);
        rotorPivot.add(bladeCarrier);
    }
    bladeGeo.dispose();

    const grilleBarGeo = makeRoundedBox(0.64 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let g = 0; g < 6; g++) {
        const bar = makeMesh(`gen_rad_grille_bar_${g + 1}`, grilleBarGeo, matFrame);
        bar.position.set(0, L.fanY - 0.22 * S + g * 0.088 * S, L.canopyD * 0.5 + 0.112 * S);
        animGroup.add(bar);
    }
    grilleBarGeo.dispose();

    // 5. Left (+X) Hero Side: Recessed Service Doors, Latches, Control Console, 512px Screen & E-Stop
    const doorPanelGeo = makeRecessedPanel(0.056 * S, 0.58 * S, 0.54 * S, 0.044 * S, 0.026 * S, 0.010 * S, { upAxis: '+x' });
    const doorCentersZ = [0.44 * S, -0.18 * S];
    for (const [idx, dz] of doorCentersZ.entries()) {
        const door = markNamedPart(makeMesh(`gen_service_door_${idx + 1}`, doorPanelGeo, matBody));
        door.position.set(L.canopyW * 0.5 + 0.014 * S, L.canopyBaseY + 0.44 * S, dz);
        animGroup.add(door);

        const latch = makeMesh(`gen_door_latch_${idx + 1}`, makeRoundedBox(0.036 * S, 0.085 * S, 0.046 * S, 0.008 * S, 1, 2.5), matChrome);
        latch.position.set(L.canopyW * 0.5 + 0.046 * S, L.canopyBaseY + 0.42 * S, dz - 0.18 * S);
        animGroup.add(latch);

        for (const hy of [L.canopyBaseY + 0.26 * S, L.canopyBaseY + 0.62 * S]) {
            const hinge = makeMesh(`gen_door_hinge_${idx + 1}_${hy > L.canopyBaseY + 0.4 ? 't' : 'b'}`, makeRoundedBox(0.030 * S, 0.055 * S, 0.042 * S, 0.007 * S, 1, 2.5), matFrame);
            hinge.position.set(L.canopyW * 0.5 + 0.042 * S, hy, dz + 0.26 * S);
            animGroup.add(hinge);
        }
    }
    doorPanelGeo.dispose();

    const controlBox = markNamedPart(makeMesh(
        'gen_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.46 * S, 0.44 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    controlBox.position.set(L.canopyW * 0.5 + 0.036 * S, L.canopyBaseY + 0.50 * S, -0.68 * S);
    animGroup.add(controlBox);

    mountSurfaceDecal('gen_control_screen', controlBox, matScreen, [0.34 * S, 0.25 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.07 * S], parent: animGroup
    });

    const eStopCollar = makeMesh('gen_estop_collar', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0, 0.022 * S]], 12), matBrass);
    eStopCollar.rotation.z = -Math.PI * 0.5;
    eStopCollar.position.set(L.canopyW * 0.5 + 0.088 * S, L.canopyBaseY + 0.36 * S, -0.78 * S);
    const eStopDome = markNamedPart(makeMesh('gen_estop_button', new THREE.SphereGeometry(0.032 * S, 10, 8), matRedStop));
    eStopDome.scale.set(0.75, 1.0, 1.0);
    eStopDome.position.set(L.canopyW * 0.5 + 0.118 * S, L.canopyBaseY + 0.36 * S, -0.78 * S);
    animGroup.add(eStopCollar, eStopDome);

    const gaugeCupGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 16);
    gaugeCupGeo.rotateZ(-Math.PI * 0.5);
    const gaugeCup = markNamedPart(makeMesh('gen_oil_gauge_housing', gaugeCupGeo, matBrass));
    gaugeCup.position.set(L.canopyW * 0.5 + 0.086 * S, L.canopyBaseY + 0.36 * S, -0.58 * S);
    animGroup.add(gaugeCup);
    gaugeCupGeo.dispose();

    mountSurfaceDecal('gen_oil_gauge_dial', gaugeCup, matGauge, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    mountSurfaceDecal('gen_hazard_stencil_l', canopy, matHazard, [0.46 * S, 0.22 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.44 * S, -0.28 * S], parent: animGroup
    });

    // 6. Right (-X) Back-3/4 Side: Acoustic Intake Louvers, Aux Junction Box & Pipe Port A
    const intakeBay = markNamedPart(makeMesh(
        'gen_intake_louver_bay',
        makeRecessedPanel(0.056 * S, 0.54 * S, 0.86 * S, 0.048 * S, 0.030 * S, 0.010 * S, { upAxis: '-x' }),
        matTrim
    ));
    intakeBay.position.set(-L.canopyW * 0.5 - 0.014 * S, L.canopyBaseY + 0.48 * S, 0.22 * S);
    animGroup.add(intakeBay);

    const louverGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.74 * S, 0.006 * S, 1, 2.5);
    for (let lv = 0; lv < 5; lv++) {
        const slat = makeMesh(`gen_intake_slat_${lv + 1}`, louverGeo, matFrame);
        slat.position.set(-L.canopyW * 0.5 - 0.034 * S, L.canopyBaseY + 0.30 * S + lv * 0.09 * S, 0.22 * S);
        slat.rotation.z = 0.28;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const auxBox = markNamedPart(makeMesh(
        'gen_aux_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.42 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    auxBox.position.set(-L.canopyW * 0.5 - 0.052 * S, L.canopyBaseY + 0.44 * S, -0.58 * S);
    animGroup.add(auxBox);

    const flangeGeo = makeLatheProfile([
        [0.048 * S, 0], [L.rFlange, 0], [L.rFlange, 0.028 * S],
        [0.066 * S, 0.028 * S], [0.066 * S, 0.11 * S], [0.048 * S, 0.11 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('gen_pipe_flange_a', flangeGeo, matChrome));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-L.canopyW * 0.5 - 0.11 * S, L.canopyBaseY + 0.44 * S, -0.58 * S);
    animGroup.add(portA);

    mountSurfaceDecal('gen_hazard_stencil_r', canopy, matHazard, [0.46 * S, 0.22 * S], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [0.22 * S, -0.28 * S], parent: animGroup
    });

    // 7. Rear (-Z) Back-3/4 Detail: Alternator Cowling, 3-Phase Breaker Box & Pipe Port B
    const rearCowl = markNamedPart(makeMesh(
        'gen_alternator_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.64 * S, 0.14 * S, 0.028 * S, 2, 2.5)),
        matTrim
    ));
    rearCowl.position.set(0, L.canopyBaseY + 0.46 * S, -L.canopyD * 0.5 - 0.052 * S);
    animGroup.add(rearCowl);

    const breakerBox = markNamedPart(makeMesh(
        'gen_breaker_output_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.12 * S, 0.016 * S, 2, 2.5)),
        matFrame
    ));
    breakerBox.position.set(0.18 * S, L.canopyBaseY + 0.44 * S, -L.canopyD * 0.5 - 0.15 * S);
    animGroup.add(breakerBox);

    const lugGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.055 * S], [0.020 * S, 0.075 * S], [0, 0.075 * S]], 10);
    lugGeo.rotateX(-Math.PI * 0.5);
    const lugMats = [matRedStop, matBrass, matChrome];
    for (let l = 0; l < 3; l++) {
        const lug = makeMesh(`gen_phase_lug_${l + 1}`, lugGeo, lugMats[l]);
        lug.position.set(0.08 * S + l * 0.10 * S, L.canopyBaseY + 0.38 * S, -L.canopyD * 0.5 - 0.205 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const portB = markNamedPart(makeMesh('gen_pipe_flange_b', flangeGeo, matChrome));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(-0.20 * S, L.canopyBaseY + 0.44 * S, -L.canopyD * 0.5 - 0.11 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 8. Corner Status Warning Beacon (Localized Emissive Accent)
    const beaconX = 0.38 * S;
    const beaconZ = 0.78 * S;
    const beaconBase = makeMesh(
        'gen_beacon_stanchion',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.085 * S], [0, 0.085 * S]], 12),
        matFrame
    );
    beaconBase.position.set(beaconX, L.roofTopY - 0.008 * S, beaconZ);
    const beaconDome = markNamedPart(makeMesh('gen_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconDome.scale.set(1.0, 1.18, 1.0);
    beaconDome.position.set(beaconX, L.roofTopY + 0.105 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);

    // 9. Optional Roof-Mounted Asymmetric Exhaust Silencer & Hinged Rain-Flap (`flap_pivot`)
    let silencerDrum = null;
    if (hasExhaustSilencer) {
        const silencerGeo = makeLatheProfile([
            [0, -L.silencerLen * 0.5],
            [L.rSilencer * 0.86, -L.silencerLen * 0.5],
            [L.rSilencer, -L.silencerLen * 0.42],
            [L.rSilencer, L.silencerLen * 0.42],
            [L.rSilencer * 0.86, L.silencerLen * 0.5],
            [0, L.silencerLen * 0.5]
        ], 16);
        silencerGeo.rotateX(Math.PI * 0.5);
        silencerDrum = markNamedPart(makeMesh('gen_exhaust_silencer', bakeConvexEdgeHighlight(silencerGeo), matChrome));
        silencerDrum.position.set(L.silencerX, L.silencerY, L.silencerZ);
        animGroup.add(silencerDrum);
        silencerGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rSilencer + 0.010 * S, 0.015 * S, 8, 18);
        for (const bz of [L.silencerZ - 0.24 * S, L.silencerZ + 0.24 * S]) {
            const band = makeMesh(`gen_silencer_strap_${bz > L.silencerZ ? 'f' : 'b'}`, bandGeo, matFrame);
            band.position.set(L.silencerX, L.silencerY, bz);
            animGroup.add(band);
            makeStrutBetween(`gen_silencer_cradle_${bz > L.silencerZ ? 'f' : 'b'}`, [L.silencerX, L.roofTopY - 0.01 * S, bz], [L.silencerX, L.silencerY - L.rSilencer * 0.85, bz], 0.028 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
        }
        bandGeo.dispose();

        const manifoldGeo = makeTaperedTube([
            [L.silencerX, L.roofTopY - 0.02 * S, L.silencerZ + 0.48 * S],
            [L.silencerX, L.silencerY - 0.02 * S, L.silencerZ + 0.48 * S],
            [L.silencerX, L.silencerY, L.silencerZ + L.silencerLen * 0.45]
        ], 0.056 * S, 12, 10);
        animGroup.add(makeMesh('gen_exhaust_manifold', manifoldGeo, matTrim));
        manifoldGeo.dispose();

        const stackGeo = makeTaperedTube([
            [L.silencerX, L.silencerY + L.rSilencer * 0.55, L.stackZ],
            [L.silencerX, L.stackTopY - 0.10 * S, L.stackZ],
            [L.silencerX, L.stackTopY, L.stackZ]
        ], L.rStack, 10, 12);
        animGroup.add(markNamedPart(makeMesh('gen_exhaust_stack', stackGeo, matChrome)));
        stackGeo.dispose();

        const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [L.silencerX, L.stackTopY, L.stackZ - L.rStack * 0.95], {
            role: 'exhaust_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        }));
        const flapOffset = makeOffsetGroup(flapPivot, 'flap_rest_offset', { rot: [-0.22, 0, 0] });
        const flapCapGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.28, 0], [L.rStack * 1.28, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const flapCap = makeMesh('gen_exhaust_rain_flap', flapCapGeo, matBrass);
        flapCap.position.set(0, 0.008 * S, L.rStack * 0.95);
        flapOffset.add(flapCap);
        flapCapGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [-L.canopyW * 0.5 - 0.22 * S, L.canopyBaseY + 0.44 * S, -0.58 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.20 * S, L.canopyBaseY + 0.44 * S, -L.canopyD * 0.5 - 0.22 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([skidBase, canopy, roofCap, radShroud], { name: 'col_generator_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (silencerDrum) {
        addAutoCollider(silencerDrum, { name: 'col_generator_silencer', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}