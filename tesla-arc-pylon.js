// Asset: tesla_arc_pylon | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal basalt plinth -> cast-iron transformer housing + recessed gauge bay -> stacked copper/ceramic Tesla coil mast -> rotary spark-gap commutator & plasma toroid crown.

export const meta = {
    id: 'tesla_arc_pylon',
    name: 'Tesla Arc Pylon',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_emitter'],
    sceneTags: ['tesla', 'pylon', 'coil', 'steampunk', 'machinery', 'generator', 'electric', 'tower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_copper', options: ['brass_copper', 'cobalt_steel', 'emerald_coil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasCapacitorBanks: { type: 'boolean', group: 'structure', default: true },
        hasDischargeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Steampunk Brass Pylon',
            values: { colorway: 'brass_copper', accentColor: '', coilRings: 4, hasCapacitorBanks: true, hasDischargeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Coil',
            values: { colorway: 'cobalt_steel', accentColor: '', coilRings: 3, hasCapacitorBanks: false, hasDischargeCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overcharged 6-Ring Tower',
            values: { colorway: 'emerald_coil', accentColor: '', coilRings: 6, hasCapacitorBanks: true, hasDischargeCrown: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night High-Voltage Surge',
            values: { colorway: 'brass_copper', accentColor: '#00E5FF', coilRings: 5, hasCapacitorBanks: true, hasDischargeCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Steel Spark Tower',
            values: { colorway: 'cobalt_steel', accentColor: '#FF9E2C', coilRings: 4, hasCapacitorBanks: false, hasDischargeCrown: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['aether_steam_dynamo', 'brass_clockwork_turret', 'copper_condenser_tank', 'voltaic_conduit_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLightningBoltGeo, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_copper', 'cobalt_steel', 'emerald_coil'], 'brass_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 6, 4);
    const hasCapacitorBanks = options.hasCapacitorBanks !== undefined ? Boolean(options.hasCapacitorBanks) : true;
    const hasDischargeCrown = options.hasDischargeCrown !== undefined ? Boolean(options.hasDischargeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasCapacitorBanks, hasDischargeCrown, nightMode, scale: S });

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
        brass_copper: { housing: '#3A414A', brass: '#D4A24C', copper: '#C46D3B', ceramic: '#E8E2D5', base: '#2B3038', glow: '#00E5FF' },
        cobalt_steel: { housing: '#303C4D', brass: '#B8C4D0', copper: '#5C8AB8', ceramic: '#DDE6EE', base: '#232830', glow: '#4DE8FF' },
        emerald_coil: { housing: '#2A423C', brass: '#D8B458', copper: '#B86A3A', ceramic: '#E6E4D8', base: '#242A2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ringStepY = 0.23 * S;
    const mastBaseY = 0.92 * S;
    const mastSpanH = (coilRings * 0.23 + 0.34) * S;
    const mastTopY = mastBaseY + mastSpanH;
    const rotorY = mastTopY + 0.08 * S;
    const toroidY = rotorY + (hasDischargeCrown ? 0.34 : 0.16) * S;

    const L = strictLayout({
        S,
        coilRings,
        rPlinth: 0.92 * S,
        plinthH: 0.22 * S,
        housingW: 0.94 * S,
        housingH: 0.68 * S,
        housingD: 0.84 * S,
        housingY: 0.22 * S + 0.34 * S,
        mastBaseY,
        ringStepY,
        mastSpanH,
        mastTopY,
        rMastBot: 0.24 * S,
        rMastTop: 0.17 * S,
        rotorY,
        rRotorRing: 0.42 * S,
        toroidY,
        rToroidMajor: 0.36 * S,
        rToroidMinor: 0.115 * S,
        portX: 0.62 * S,
        portY: 0.56 * S,
        rGauge: 0.10 * S,
        rCap: 0.115 * S,
        capH: 0.46 * S,
        capOrbitR: 0.68 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_pylon_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matHousing = makeMat('mat_pylon_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_pylon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_pylon_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_pylon_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_pylon_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.06
    });
    const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
        color: '#9EE2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pylon_arc_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_base) matByName.mat_pylon_base.color.set(p.base);
        if (matByName.mat_pylon_housing) matByName.mat_pylon_housing.color.set(p.housing);
        if (matByName.mat_pylon_brass) matByName.mat_pylon_brass.color.set(p.brass);
        if (matByName.mat_pylon_copper) matByName.mat_pylon_copper.color.set(p.copper);
        if (matByName.mat_pylon_rotor) matByName.mat_pylon_rotor.color.set(p.brass);
        if (matByName.mat_pylon_ceramic) matByName.mat_pylon_ceramic.color.set(p.ceramic);
        if (matByName.mat_pylon_arc_core) {
            matByName.mat_pylon_arc_core.color.set(g);
            setDayEmissive(matByName.mat_pylon_arc_core, g, 0.38);
            setNightEmissive(matByName.mat_pylon_arc_core, g, 1.65);
        }
    });

    const baseGroup = [];
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.25);
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.025 * S, { axis: 'y', bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('pylon_octagonal_plinth', plinthGeo, matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGroup.push(plinth);
    plinthGeo.dispose();

    const plinthCollarGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.72, 0], [L.rPlinth * 0.72, 0.045 * S], [L.rPlinth * 0.64, 0.07 * S], [0, 0.07 * S]
    ], 16);
    const plinthCollar = makeMesh('pylon_plinth_collar', plinthCollarGeo, matHousing);
    plinthCollar.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(plinthCollar);
    plinthCollarGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.25);
        const bolt = makeMesh(`pylon_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * L.rPlinth * 0.80, L.plinthH - 0.008 * S, Math.sin(ang) * L.rPlinth * 0.80);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
    const housing = markNamedPart(makeMesh('pylon_transformer_housing', housingGeo, matHousing));
    housing.position.set(0, L.housingY, 0);
    animGroup.add(housing);
    baseGroup.push(housing);
    housingGeo.dispose();

    const deckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.86, 0.07 * S, L.housingD * 0.86, 0.022 * S, 2, L.smooth));
    const deckCap = makeMesh('pylon_housing_deck', deckCapGeo, matBrass);
    deckCap.position.set(0, L.plinthH + L.housingH + 0.015 * S, 0);
    animGroup.add(deckCap);
    deckCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const sx = Math.cos(ang);
        const sz = Math.sin(ang);
        makeStrutBetween(
            `pylon_buttress_leg_${i + 1}`,
            [sx * L.rPlinth * 0.70, L.plinthH + 0.01 * S, sz * L.rPlinth * 0.70],
            [sx * L.housingW * 0.44, L.plinthH + L.housingH * 0.78, sz * L.housingD * 0.44],
            [0.055 * S, 0.042 * S],
            matHousing,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const panelGeo = makeRecessedPanel(0.56 * S, 0.42 * S, 0.08 * S, 0.045 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' });
    const frontPanel = markNamedPart(makeMesh('pylon_control_bay', panelGeo, matHousing));
    frontPanel.position.set(0, L.housingY, L.housingD * 0.5 + 0.012 * S);
    animGroup.add(frontPanel);
    panelGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.90, 0.062 * S], [0, 0.062 * S]
    ], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('pylon_voltage_gauge_body', dialGeo, matBrass));
    dialBody.position.set(-0.11 * S, L.housingY + 0.06 * S, L.housingD * 0.5 + 0.025 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const dialRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.013 * S, 8, 20);
    const dialRim = makeMesh('pylon_voltage_gauge_rim', dialRimGeo, matCopper);
    dialRim.position.set(-0.11 * S, L.housingY + 0.06 * S, L.housingD * 0.5 + 0.085 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pylon_gauge_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6E2D5';
        ctx2d.lineWidth = 6;
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI * 0.78 + (k / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.28, cy - w * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pylon_voltage_gauge_dial', dialBody, matDialDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matPlaque = makeCanvasDecal('mat_pylon_hazard_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A828';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillRect(0, h * 0.76, w, h * 0.24);
        ctx2d.fillStyle = '#181C24';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 16, 0);
            ctx2d.lineTo(sx + 4, h * 0.24); ctx2d.lineTo(sx - 12, h * 0.24);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV 120KV', w * 0.5, h * 0.50, w * 0.86);
    }, {
        width: 256, height: 128,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('pylon_hazard_plaque', frontPanel, matPlaque, [0.30 * S, 0.11 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, offsetUV: [0, -0.105 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const breakerBase = makeMesh('pylon_breaker_base', makeRoundedBox(0.08 * S, 0.14 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
    breakerBase.position.set(0.14 * S, L.housingY + 0.06 * S, L.housingD * 0.5 + 0.032 * S);
    const breakerArm = makeMesh('pylon_breaker_lever', makeRoundedBox(0.03 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.5), matCopper);
    breakerArm.position.set(0.14 * S, L.housingY + 0.09 * S, L.housingD * 0.5 + 0.072 * S);
    breakerArm.rotation.x = -0.45;
    animGroup.add(breakerBase, breakerArm);

    const finGeo = makeRoundedBox(0.68 * S, 0.034 * S, 0.085 * S, 0.009 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pylon_rear_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0, L.plinthH + 0.14 * S + f * 0.135 * S, -(L.housingD * 0.5 + 0.03 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.035 * S], [0.105 * S, 0.035 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pylon_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.48), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const auxBox = markNamedPart(makeMesh('pylon_aux_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.26 * S, 0.025 * S, 2, L.smooth)), matHousing));
    auxBox.position.set(L.housingW * 0.5 + 0.08 * S, L.plinthH + 0.18 * S, -0.26 * S);
    animGroup.add(auxBox);

    const auxConduitGeo = makeTaperedTube([
        [L.housingW * 0.5 + 0.08 * S, L.plinthH + 0.33 * S, -0.26 * S],
        [L.housingW * 0.5 + 0.06 * S, L.plinthH + 0.56 * S, -0.22 * S],
        [0.24 * S, L.mastBaseY + 0.04 * S, -0.14 * S]
    ], [0.036 * S, 0.032 * S, 0.030 * S], 12, 8);
    animGroup.add(makeMesh('pylon_aux_conduit', auxConduitGeo, matCopper));
    auxConduitGeo.dispose();

    const beaconBase = makeMesh('pylon_beacon_base', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]
    ], 12), matBrass);
    beaconBase.position.set(L.housingW * 0.5 + 0.10 * S, L.plinthH + 0.34 * S, -0.20 * S);
    const beaconDome = makeMesh('pylon_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
    beaconDome.position.set(L.housingW * 0.5 + 0.10 * S, L.plinthH + 0.41 * S, -0.20 * S);
    animGroup.add(beaconBase, beaconDome);

    if (hasCapacitorBanks) {
        const capAngles = [-2.18, 2.18, Math.PI];
        const capEndGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.12, 0], [L.rCap * 1.12, 0.045 * S], [L.rCap * 0.96, 0.065 * S], [0, 0.065 * S]
        ], 14);
        const capGlassGeo = makeLatheProfile([
            [0, 0], [L.rCap, 0], [L.rCap, L.capH], [0, L.capH]
        ], 14);
        const capCoreGeo = makeLatheProfile([
            [0, 0], [L.rCap * 0.44, 0], [L.rCap * 0.44, L.capH * 0.88], [0, L.capH * 0.88]
        ], 10);

        for (let c = 0; c < capAngles.length; c++) {
            const ang = capAngles[c];
            const cx = Math.sin(ang) * L.capOrbitR;
            const cz = Math.cos(ang) * L.capOrbitR;
            const cBotY = L.plinthH - 0.008 * S;

            const capBot = makeMesh(`pylon_cap_base_${c + 1}`, capEndGeo, matBrass);
            capBot.position.set(cx, cBotY, cz);
            const capCore = makeMesh(`pylon_cap_core_${c + 1}`, capCoreGeo, matGlow, false);
            capCore.position.set(cx, cBotY + 0.05 * S, cz);
            const capGlass = makeMesh(`pylon_cap_glass_${c + 1}`, capGlassGeo, matGlass, false);
            capGlass.position.set(cx, cBotY + 0.03 * S, cz);
            const capTop = makeMesh(`pylon_cap_top_${c + 1}`, capEndGeo, matBrass);
            capTop.position.set(cx, cBotY + L.capH + 0.015 * S, cz);
            animGroup.add(capBot, capCore, capGlass, capTop);

            const busGeo = makeTaperedTube([
                [cx, cBotY + L.capH + 0.06 * S, cz],
                [cx * 0.86, L.mastBaseY + 0.06 * S, cz * 0.86],
                [cx * 0.34, L.mastBaseY + 0.02 * S, cz * 0.34]
            ], [0.028 * S, 0.026 * S, 0.026 * S], 10, 8);
            animGroup.add(makeMesh(`pylon_cap_busbar_${c + 1}`, busGeo, matCopper));
            busGeo.dispose();
        }
        capEndGeo.dispose();
        capGlassGeo.dispose();
        capCoreGeo.dispose();
    }

    const mastGroup = [];
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBot * 1.24, 0],
        [L.rMastBot * 1.18, 0.08 * S],
        [L.rMastBot, 0.14 * S],
        [L.rMastTop, L.mastSpanH - 0.06 * S],
        [L.rMastTop * 1.18, L.mastSpanH],
        [0, L.mastSpanH]
    ], 18);
    const mastCore = markNamedPart(makeMesh('pylon_central_mast', mastGeo, matHousing));
    mastCore.position.set(0, L.mastBaseY - 0.02 * S, 0);
    animGroup.add(mastCore);
    mastGroup.push(mastCore);
    mastGeo.dispose();

    for (let r = 0; r < L.coilRings; r++) {
        const u = r / Math.max(1, L.coilRings - 1);
        const ry = L.mastBaseY + 0.18 * S + r * L.ringStepY;
        const rDisc = (0.37 - u * 0.09) * S;

        const ceramicGeo = makeLatheProfile([
            [0, 0],
            [rDisc * 0.74, 0],
            [rDisc * 0.96, 0.026 * S],
            [rDisc, 0.048 * S],
            [rDisc * 0.96, 0.070 * S],
            [rDisc * 0.74, 0.092 * S],
            [0, 0.092 * S]
        ], 20);
        const ceramicRing = makeMesh(`pylon_insulator_disc_${r + 1}`, ceramicGeo, matCeramic);
        ceramicRing.position.set(0, ry, 0);
        animGroup.add(ceramicRing);
        ceramicGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(rDisc * 0.94, 0.026 * S, 8, 22);
        coilGeo.rotateX(Math.PI * 0.5);
        const coilMesh = makeMesh(`pylon_copper_winding_${r + 1}`, coilGeo, matCopper);
        coilMesh.position.set(0, ry + 0.115 * S, 0);
        animGroup.add(coilMesh);
        coilGeo.dispose();
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.19 * S, -0.07 * S], [0.22 * S, -0.02 * S], [0.22 * S, 0.04 * S], [0.18 * S, 0.07 * S], [0, 0.07 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('pylon_commutator_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    if (hasDischargeCrown) {
        const collectorRingGeo = new THREE.TorusGeometry(L.rRotorRing, 0.028 * S, 8, 24);
        collectorRingGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('pylon_collector_ring', collectorRingGeo, matRotor)));
        collectorRingGeo.dispose();

        const tipGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
        for (let a = 0; a < 3; a++) {
            const ang = a * (Math.PI * 2 / 3);
            const dx = Math.cos(ang);
            const dz = Math.sin(ang);
            makeStrutBetween(
                `pylon_spark_arm_${a + 1}`,
                [dx * 0.16 * S, 0, dz * 0.16 * S],
                [dx * (L.rRotorRing + 0.08 * S), 0.14 * S, dz * (L.rRotorRing + 0.08 * S)],
                [0.028 * S, 0.020 * S],
                matRotor,
                { embed: 0.02 * S, radialSeg: 8, parent: rotorPivot }
            );
            const tip = makeMesh(`pylon_spark_electrode_${a + 1}`, tipGeo, matGlow, false);
            tip.position.set(dx * (L.rRotorRing + 0.09 * S), 0.155 * S, dz * (L.rRotorRing + 0.09 * S));
            rotorPivot.add(tip);
        }
        tipGeo.dispose();
    } else {
        const finBladeGeo = makeRoundedBox(0.54 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
        const blade1 = makeMesh('pylon_rotor_bar_1', finBladeGeo, matRotor);
        const blade2 = makeMesh('pylon_rotor_bar_2', finBladeGeo, matRotor);
        blade2.rotation.y = Math.PI * 0.5;
        rotorPivot.add(blade1, blade2);
        finBladeGeo.dispose();
    }

    const neckStemGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, (L.toroidY - L.rotorY) + 0.02 * S], [0, (L.toroidY - L.rotorY) + 0.02 * S]
    ], 14);
    const neckStem = makeMesh('pylon_crown_neck', neckStemGeo, matHousing);
    neckStem.position.set(0, L.rotorY + 0.02 * S, 0);
    animGroup.add(neckStem);
    neckStemGeo.dispose();

    const toroidGeo = new THREE.TorusGeometry(L.rToroidMajor, L.rToroidMinor, 14, 28);
    toroidGeo.rotateX(Math.PI * 0.5);
    const toroidRing = markNamedPart(makeMesh('pylon_tesla_toroid', toroidGeo, matBrass));
    toroidRing.position.set(0, L.toroidY, 0);
    animGroup.add(toroidRing);
    mastGroup.push(toroidRing);
    toroidGeo.dispose();

    const crownCapGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rToroidMajor * 0.74, -0.06 * S],
        [L.rToroidMajor * 0.68, 0.06 * S],
        [0.14 * S, 0.14 * S],
        [0.055 * S, 0.24 * S],
        [0.022 * S, 0.44 * S],
        [0, 0.48 * S]
    ], 18);
    const crownCap = markNamedPart(makeMesh('pylon_finial_spire', crownCapGeo, matCopper));
    crownCap.position.set(0, L.toroidY + 0.02 * S, 0);
    animGroup.add(crownCap);
    mastGroup.push(crownCap);
    crownCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.toroidY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 1.1 }
    }));

    const plasmaOrb = markNamedPart(makeMesh('pylon_plasma_core', new THREE.SphereGeometry(0.135 * S, 14, 12), matGlow, false));
    plasmaOrb.position.set(0, 0.02 * S, 0);
    corePivot.add(plasmaOrb);

    if (hasDischargeCrown) {
        for (let b = 0; b < 3; b++) {
            const ang = b * (Math.PI * 2 / 3) + 0.35;
            const pEnd = [Math.cos(ang) * L.rToroidMajor * 0.94, 0.0, Math.sin(ang) * L.rToroidMajor * 0.94];
            const boltGeo = makeLightningBoltGeo([0, 0.04 * S, 0], pEnd, {
                segments: 7, jaggedness: 0.045 * S, radius: 0.014 * S, branches: 1, seed: 41 + b * 17
            });
            const arcMesh = makeMesh(`pylon_arc_bolt_${b + 1}`, boltGeo, matGlow, false);
            arcMesh.userData.allowFloat = true;
            corePivot.add(arcMesh);
            boltGeo.dispose();
        }
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', corePivot, [0, 0.48 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseGroup, { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mastGroup, { name: 'col_pylon_mast', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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