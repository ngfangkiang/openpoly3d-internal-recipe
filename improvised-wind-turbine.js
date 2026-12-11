// Asset: improvised_wind_turbine | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Salvaged off-grid wind turbine with bolted A-frame mast, yawing dynamo nacelle, twisted airfoil blades, and optional battery bank.
export const meta = {
    id: 'improvised_wind_turbine',
    name: 'Improvised Wind Turbine',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'power_generator', 'pipe_ports'],
    sceneTags: ['wind_turbine', 'improvised', 'salvaged', 'generator', 'green_energy', 'machinery', 'off_grid'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'salvage_rust', options: ['salvage_rust', 'workshop_teal', 'hazard_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        hasBatteryBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Salvage Rust Turbine', values: { colorway: 'salvage_rust', accentColor: '', bladeCount: 3, towerHeight: 3.4, hasBatteryBank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'workshop_teal', accentColor: '', bladeCount: 3, towerHeight: 2.6, hasBatteryBank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 5-Blade Tower', values: { colorway: 'hazard_ochre', accentColor: '', bladeCount: 5, towerHeight: 4.4, hasBatteryBank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Beacon Active', values: { colorway: 'salvage_rust', accentColor: '#00E5FF', bladeCount: 4, towerHeight: 3.7, hasBatteryBank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Teal 4-Blade Stripped', values: { colorway: 'workshop_teal', accentColor: '#FF9E2C', bladeCount: 4, towerHeight: 3.1, hasBatteryBank: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['salvaged_solar_array', 'offgrid_battery_bank', 'portable_diesel_generator', 'scrap_power_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['salvage_rust', 'workshop_teal', 'hazard_ochre'], 'salvage_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const towerHeight = clamp(options.towerHeight, 2.6, 4.4, 3.4);
    const hasBatteryBank = options.hasBatteryBank !== undefined ? Boolean(options.hasBatteryBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, towerHeight, hasBatteryBank, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        salvage_rust: {
            sheet: '#A65233', blade: '#E4D8C4', frame: '#3C434D', rotorMetal: '#B8C4D0',
            copper: '#D49448', concrete: '#727882', wood: '#8E623B', rubber: '#262A30', glow: '#FF9E2C'
        },
        workshop_teal: {
            sheet: '#2F6E6D', blade: '#E8EDF2', frame: '#363E48', rotorMetal: '#C4CFD9',
            copper: '#D4A24C', concrete: '#78808A', wood: '#9C6B3F', rubber: '#252930', glow: '#00E5FF'
        },
        hazard_ochre: {
            sheet: '#C98A2B', blade: '#3A414A', frame: '#343A42', rotorMetal: '#C6D0DA',
            copper: '#D69A42', concrete: '#6F7680', wood: '#7D5432', rubber: '#22262C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.salvage_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = towerHeight * S;
    const plinthH = 0.20 * S;
    const bladeLen = clamp(towerHeight * 0.37, 0.98, 1.48, 1.26) * S;

    const L = strictLayout({
        S,
        towerH,
        plinthW: 1.38 * S,
        plinthH,
        plinthD: 1.38 * S,
        mastBaseY: plinthH - 0.02 * S,
        mastTopY: plinthH + towerH,
        rMastBot: 0.115 * S,
        rMastTop: 0.078 * S,
        legSpread: 0.52 * S,
        braceTopY: plinthH + towerH * 0.54,
        yawY: plinthH + towerH + 0.04 * S,
        nacelleMidY: 0.24 * S,
        nacelleW: 0.44 * S,
        nacelleH: 0.36 * S,
        nacelleD: 0.84 * S,
        hubZ: 0.56 * S,
        rHub: 0.135 * S,
        rAlternator: 0.165 * S,
        rBeacon: 0.052 * S,
        rGauge: 0.095 * S,
        bladeLen,
        tailLen: 0.96 * S,
        bladeCount,
        hasBatteryBank
    });

    const matConcrete = makeMat('mat_turb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_turb_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matSheet = makeMat('mat_turb_sheet', 'primary_surface', {
        color: pal.sheet, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBlade = makeMat('mat_turb_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.76, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matRotorMetal = makeMat('mat_turb_rotor_metal', 'metal_hardware', {
        color: pal.rotorMetal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_turb_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_turb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matWood = makeMat('mat_turb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_turb_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matBeacon = makeMat('mat_turb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_turb_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B26';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 20, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(14, 24, w - 28, h - 48);
        ctx2d.strokeStyle = '#E5B24C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(16, 26, w - 32, h - 52);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-48V GEN', w * 0.5, h * 0.5, w - 48);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.12 });

    const matVaneDecal = makeCanvasDecal('mat_turb_vane_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.beginPath();
        ctx2d.moveTo(26, h * 0.5); ctx2d.lineTo(w * 0.52, 24); ctx2d.lineTo(w * 0.52, h * 0.34);
        ctx2d.lineTo(w - 24, h * 0.34); ctx2d.lineTo(w - 24, h * 0.66); ctx2d.lineTo(w * 0.52, h * 0.66);
        ctx2d.lineTo(w * 0.52, h - 24); ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#1E2228';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.10 });

    const matVoltDial = makeCanvasDecal('mat_turb_volt_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#4ADE80';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.75); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.75, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('48V DC', w * 0.5, h * 0.78, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.salvage_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turb_sheet) matByName.mat_turb_sheet.color.set(p.sheet);
        if (matByName.mat_turb_blade) matByName.mat_turb_blade.color.set(p.blade);
        if (matByName.mat_turb_frame) matByName.mat_turb_frame.color.set(p.frame);
        if (matByName.mat_turb_rotor_metal) matByName.mat_turb_rotor_metal.color.set(p.rotorMetal);
        if (matByName.mat_turb_copper) matByName.mat_turb_copper.color.set(p.copper);
        if (matByName.mat_turb_beacon) {
            matByName.mat_turb_beacon.color.set(g);
            setDayEmissive(matByName.mat_turb_beacon, g, 0.28);
            setNightEmissive(matByName.mat_turb_beacon, g, 1.55);
        }
        if (matByName.mat_turb_volt_dial) {
            setDayEmissive(matByName.mat_turb_volt_dial, g, 0.20);
            setNightEmissive(matByName.mat_turb_volt_dial, g, 1.15);
        }
    });

    // 1. Concrete Foundation Plinth & Anchor Footings
    const plinth = markNamedPart(makeMesh('turb_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, 2.4)), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footPadGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 6);
    const cornerCoords = [
        [-L.legSpread, -L.legSpread], [L.legSpread, -L.legSpread],
        [-L.legSpread, L.legSpread], [L.legSpread, L.legSpread]
    ];
    for (const [idx, [cx, cz]] of cornerCoords.entries()) {
        const pad = makeMesh(`turb_foot_pad_${idx + 1}`, footPadGeo, matFrame);
        pad.position.set(cx, L.plinthH + 0.025 * S, cz);
        animGroup.add(pad);
        const bolt = makeMesh(`turb_anchor_bolt_${idx + 1}`, boltGeo, matCopper);
        bolt.position.set(cx * 1.08, L.plinthH + 0.055 * S, cz * 1.08);
        animGroup.add(bolt);
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // 2. Central Telescoping Salvaged Steel Mast & Bolted Flanges
    const midFlangeY = L.plinthH + L.towerH * 0.42;
    const upperFlangeY = L.plinthH + L.towerH * 0.74;
    const mastProfile = [
        [0, 0],
        [L.rMastBot * 1.48, 0],
        [L.rMastBot * 1.48, 0.06 * S],
        [L.rMastBot, 0.09 * S],
        [L.rMastBot * 0.96, L.towerH * 0.41],
        [L.rMastBot * 1.24, L.towerH * 0.41],
        [L.rMastBot * 1.24, L.towerH * 0.44],
        [L.rMastBot * 0.84, L.towerH * 0.44],
        [L.rMastBot * 0.80, L.towerH * 0.73],
        [L.rMastTop * 1.26, L.towerH * 0.73],
        [L.rMastTop * 1.26, L.towerH * 0.76],
        [L.rMastTop, L.towerH * 0.76],
        [L.rMastTop * 0.94, L.towerH],
        [L.rMastTop * 1.42, L.towerH],
        [L.rMastTop * 1.42, L.towerH + 0.05 * S],
        [0, L.towerH + 0.05 * S]
    ];
    const mastMesh = markNamedPart(makeMesh('turb_steel_mast', makeLatheProfile(mastProfile, 16), matFrame));
    mastMesh.position.set(0, L.mastBaseY, 0);
    animGroup.add(mastMesh);

    // 3. Bolted A-Frame Scaffold Legs & Cross-Ties (kept strictly below rotor sweep)
    const braceCollar = makeMesh('turb_brace_collar', makeLatheProfile([
        [0, -0.05 * S], [L.rMastBot * 1.38, -0.05 * S], [L.rMastBot * 1.38, 0.05 * S], [0, 0.05 * S]
    ], 12), matSheet);
    braceCollar.position.set(0, L.braceTopY, 0);
    animGroup.add(braceCollar);

    const midTierY = L.plinthH + (L.braceTopY - L.plinthH) * 0.46;
    const midSpread = L.legSpread * 0.58;
    for (const [idx, [cx, cz]] of cornerCoords.entries()) {
        const topX = Math.sign(cx) * L.rMastBot * 0.95;
        const topZ = Math.sign(cz) * L.rMastBot * 0.95;
        makeStrutBetween(
            `turb_scaffold_leg_${idx + 1}`,
            [cx, L.plinthH + 0.04 * S, cz],
            [topX, L.braceTopY, topZ],
            [0.036 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    const tiePairs = [
        [[-midSpread, midTierY, -midSpread], [midSpread, midTierY, -midSpread]],
        [[midSpread, midTierY, -midSpread], [midSpread, midTierY, midSpread]],
        [[midSpread, midTierY, midSpread], [-midSpread, midTierY, midSpread]],
        [[-midSpread, midTierY, midSpread], [-midSpread, midTierY, -midSpread]]
    ];
    for (const [idx, [pA, pB]] of tiePairs.entries()) {
        const yOff = (idx % 2 === 0 ? 0.012 : -0.012) * S;
        makeStrutBetween(
            `turb_cross_tie_${idx + 1}`,
            [pA[0], pA[1] + yOff, pA[2]],
            [pB[0], pB[1] + yOff, pB[2]],
            0.020 * S,
            matFrame,
            { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // Rear Maintenance Climbing Rungs on -Z Mast Face (rich back_34 detail)
    const rungGeo = makeRoundedBox(0.24 * S, 0.024 * S, 0.075 * S, 0.008 * S, 1, 2.4);
    const rungCount = clampInt(Math.floor(towerHeight * 2.1), 5, 8, 6);
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.6) / (rungCount + 0.6);
        const ry = L.plinthH + 0.34 * S + t * (L.towerH - 0.62 * S);
        const rMastHere = L.rMastBot + (L.rMastTop - L.rMastBot) * t;
        const rung = makeMesh(`turb_climb_rung_${r + 1}`, rungGeo, matCopper);
        rung.position.set(0, ry, -(rMastHere + 0.026 * S));
        rung.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 4. Lower Junction Box, Heavy Conduit & Standard Pipe Ports
    const jBoxW = 0.34 * S;
    const jBoxH = 0.42 * S;
    const jBoxD = 0.22 * S;
    const jBox = markNamedPart(makeMesh('turb_junction_box', bakeConvexEdgeHighlight(makeRecessedPanel(jBoxW, jBoxH, jBoxD, 0.032 * S, 0.03 * S, 0.012 * S, { face: '+z' })), matSheet));
    jBox.position.set(-0.22 * S, L.plinthH + 0.56 * S, 0.14 * S);
    animGroup.add(jBox);
    makeStrutBetween('turb_jbox_bracket_top', [-0.04 * S, L.plinthH + 0.68 * S, 0.02 * S], [-0.14 * S, L.plinthH + 0.68 * S, 0.10 * S], 0.022 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('turb_jbox_bracket_bot', [-0.04 * S, L.plinthH + 0.44 * S, 0.02 * S], [-0.14 * S, L.plinthH + 0.44 * S, 0.10 * S], 0.022 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    mountSurfaceDecal('turb_jbox_stencil', jBox, matStencil, [0.24 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.05 * S], insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const jLed = makeMesh('turb_jbox_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matBeacon, false);
    jLed.position.set(-0.14 * S, L.plinthH + 0.45 * S, 0.245 * S);
    animGroup.add(jLed);

    const conduitPts = [
        [-0.22 * S, L.plinthH + 0.74 * S, 0.12 * S],
        [-0.14 * S, L.plinthH + 0.92 * S, 0.08 * S],
        [-0.125 * S, midFlangeY, 0.04 * S],
        [-0.108 * S, upperFlangeY, 0.02 * S],
        [-0.085 * S, L.mastTopY - 0.06 * S, 0.0]
    ];
    const conduitMesh = makeMesh('turb_power_conduit', makeTaperedTube(conduitPts, 0.024 * S, 18, 8), matRubber);
    animGroup.add(conduitMesh);

    const flangeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.026 * S], [0.044 * S, 0.026 * S], [0.044 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const portA = makeMesh('turb_port_flange_a', flangeGeo, matFrame);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-0.37 * S, L.plinthH + 0.52 * S, 0.14 * S);
    animGroup.add(portA);

    const portB = makeMesh('turb_port_flange_b', flangeGeo, matFrame);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(hasBatteryBank ? 0.62 * S : 0.10 * S, L.plinthH + 0.44 * S, hasBatteryBank ? 0.02 * S : 0.0);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 5. Optional Asymmetric Salvaged Battery Bank & Analog Voltmeter (structure knob)
    if (hasBatteryBank) {
        const bankGroup = markNamedPart(makeGroup('turb_battery_bank'));
        bankGroup.position.set(0.36 * S, L.plinthH, 0.02 * S);
        animGroup.add(bankGroup);

        const palletGeo = makeRoundedBox(0.48 * S, 0.055 * S, 0.44 * S, 0.012 * S, 1, 2.4);
        const pallet = makeMesh('turb_battery_pallet', palletGeo, matWood);
        pallet.position.set(0, 0.022 * S, 0);
        bankGroup.add(pallet);
        palletGeo.dispose();

        const cellGeo = makeRoundedBox(0.19 * S, 0.28 * S, 0.34 * S, 0.022 * S, 2, 2.5);
        for (const [ci, ox] of [-0.115 * S, 0.115 * S].entries()) {
            const cell = makeMesh(`turb_battery_cell_${ci + 1}`, cellGeo, matRubber);
            cell.position.set(ox, 0.185 * S, 0);
            bankGroup.add(cell);
            const termL = makeMesh(`turb_batt_term_p_${ci + 1}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.04 * S], [0, 0.04 * S]], 8), matCopper);
            termL.position.set(ox - 0.04 * S, 0.32 * S, 0.08 * S);
            const termR = makeMesh(`turb_batt_term_n_${ci + 1}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.04 * S], [0, 0.04 * S]], 8), matFrame);
            termR.position.set(ox + 0.04 * S, 0.32 * S, -0.08 * S);
            bankGroup.add(termL, termR);
        }
        cellGeo.dispose();

        const inverter = makeMesh('turb_inverter_box', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.30 * S, 0.024 * S, 2, 2.5)), matSheet);
        inverter.position.set(0, 0.44 * S, -0.02 * S);
        bankGroup.add(inverter);

        const gaugeHousing = makeMesh('turb_volt_bezel_body', makeLatheProfile([
            [0, -0.025 * S], [L.rGauge * 1.12, -0.025 * S], [L.rGauge * 1.12, 0.025 * S], [0, 0.025 * S]
        ], 16), matCopper);
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(0, 0.44 * S, 0.145 * S);
        bankGroup.add(gaugeHousing);

        const dialFaceDiam = L.rGauge * 2 * 0.90;
        mountSurfaceDecal('turb_volt_dial_decal', gaugeHousing, matVoltDial, [dialFaceDiam, dialFaceDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bankGroup
        });

        const gaugeGlass = makeMesh('turb_volt_glass', makeLatheProfile([
            [0, 0], [L.rGauge * 0.94, 0], [L.rGauge * 0.94, 0.012 * S], [0, 0.016 * S]
        ], 14), matGlass, false);
        gaugeGlass.rotation.x = Math.PI * 0.5;
        gaugeGlass.position.set(0, 0.44 * S, 0.172 * S);
        bankGroup.add(gaugeGlass);

        const jumperPts = [
            [-0.22 * S, L.plinthH + 0.38 * S, 0.14 * S],
            [0.02 * S, L.plinthH + 0.30 * S, 0.22 * S],
            [0.24 * S, L.plinthH + 0.42 * S, 0.14 * S]
        ];
        animGroup.add(makeMesh('turb_battery_jumper', makeTaperedTube(jumperPts, 0.022 * S, 12, 8), matRubber));
    }

    // 6. Yawing Nacelle & Dynamo Turret (turret_yaw_pivot)
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRing = makeMesh('turb_yaw_slew_ring', makeLatheProfile([
        [0, -0.04 * S], [0.16 * S, -0.04 * S], [0.16 * S, 0.03 * S], [0.13 * S, 0.05 * S], [0, 0.05 * S]
    ], 16), matCopper);
    yawPivot.add(slewRing);

    const bedplate = markNamedPart(makeMesh('turb_nacelle_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW * 1.06, 0.08 * S, L.nacelleD * 1.04, 0.018 * S, 2, 2.5)), matFrame));
    bedplate.position.set(0, 0.08 * S, 0.02 * S);
    yawPivot.add(bedplate);

    const alternatorGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rAlternator * 0.85, -0.26 * S], [L.rAlternator, -0.20 * S],
        [L.rAlternator, 0.22 * S], [L.rAlternator * 0.88, 0.28 * S], [L.rAlternator * 0.54, 0.34 * S],
        [L.rAlternator * 0.54, 0.44 * S], [0, 0.44 * S]
    ], 16);
    alternatorGeo.rotateX(Math.PI * 0.5);
    const alternator = markNamedPart(makeMesh('turb_dynamo_drum', alternatorGeo, matFrame));
    alternator.position.set(0, L.nacelleMidY, 0.06 * S);
    yawPivot.add(alternator);
    alternatorGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rAlternator * 0.96, 0.018 * S, 8, 16);
    for (let c = 0; c < 4; c++) {
        const coil = makeMesh(`turb_stator_coil_${c + 1}`, coilGeo, matCopper);
        coil.position.set(0, L.nacelleMidY, -0.10 * S + c * 0.095 * S);
        yawPivot.add(coil);
    }
    coilGeo.dispose();

    const cowling = markNamedPart(makeMesh('turb_nacelle_cowling', bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW, L.nacelleH, L.nacelleD * 0.78, 0.05 * S, 2, 2.4, 0.88)), matSheet));
    cowling.position.set(0, L.nacelleMidY + 0.04 * S, -0.06 * S);
    yawPivot.add(cowling);

    const ventGeoL = makeRecessedPanel(0.05 * S, 0.16 * S, 0.34 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' });
    const ventL = makeMesh('turb_cowling_vent_l', ventGeoL, matFrame);
    ventL.position.set(L.nacelleW * 0.48, L.nacelleMidY + 0.04 * S, -0.06 * S);
    yawPivot.add(ventL);
    ventGeoL.dispose();

    const ventGeoR = makeRecessedPanel(0.05 * S, 0.16 * S, 0.34 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' });
    const ventR = makeMesh('turb_cowling_vent_r', ventGeoR, matFrame);
    ventR.position.set(-L.nacelleW * 0.48, L.nacelleMidY + 0.04 * S, -0.06 * S);
    yawPivot.add(ventR);
    ventGeoR.dispose();

    const topHatch = makeMesh('turb_nacelle_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.045 * S, 0.34 * S, 0.012 * S, 1, 2.5)), matFrame);
    topHatch.position.set(-0.04 * S, L.nacelleMidY + L.nacelleH * 0.5 + 0.055 * S, -0.08 * S);
    yawPivot.add(topHatch);

    // Top-right Asymmetric Aviation Warning Beacon
    const beaconPedestal = makeMesh('turb_beacon_pedestal', makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.044 * S, 0.09 * S], [0, 0.09 * S]
    ], 10), matFrame);
    beaconPedestal.position.set(0.11 * S, L.nacelleMidY + L.nacelleH * 0.5 + 0.02 * S, -0.22 * S);
    yawPivot.add(beaconPedestal);

    const beaconBulb = makeMesh('turb_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
    beaconBulb.position.set(0.11 * S, L.nacelleMidY + L.nacelleH * 0.5 + 0.135 * S, -0.22 * S);
    yawPivot.add(beaconBulb);

    const beaconGuard = makeMesh('turb_beacon_guard', new THREE.TorusGeometry(L.rBeacon * 1.28, 0.008 * S, 6, 14), matCopper);
    beaconGuard.rotation.x = Math.PI * 0.5;
    beaconGuard.position.set(0.11 * S, L.nacelleMidY + L.nacelleH * 0.5 + 0.135 * S, -0.22 * S);
    yawPivot.add(beaconGuard);

    // Rear Directional Tail Boom & Salvaged Road-Sign Vane
    const tailEndZ = -L.nacelleD * 0.44 - L.tailLen;
    makeStrutBetween('turb_tail_boom_main', [0, L.nacelleMidY + 0.02 * S, -L.nacelleD * 0.36], [0, L.nacelleMidY + 0.06 * S, tailEndZ + 0.12 * S], [0.036 * S, 0.026 * S], matFrame, { embed: 0.03 * S, radialSeg: 8, parent: yawPivot });
    makeStrutBetween('turb_tail_boom_brace', [0, 0.08 * S, -L.nacelleD * 0.42], [0, L.nacelleMidY + 0.04 * S, tailEndZ * 0.65], 0.020 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: yawPivot });

    const vanePts = [
        [0, -0.18 * S],
        [0.44 * S, -0.26 * S],
        [0.52 * S, -0.12 * S],
        [0.48 * S, 0.28 * S],
        [0.06 * S, 0.24 * S],
        [-0.04 * S, 0.10 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.036 * S, 0.009 * S, { axis: 'x', bevelSegments: 1, cornerRadius: 0.02 * S }));
    const tailVane = markNamedPart(makeMesh('turb_tail_vane', vaneGeo, matSheet));
    tailVane.rotation.y = Math.PI;
    tailVane.position.set(0, L.nacelleMidY + 0.08 * S, tailEndZ + 0.36 * S);
    yawPivot.add(tailVane);
    vaneGeo.dispose();

    const vaneStrapGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.34 * S, 0.008 * S, 1, 2.5);
    for (const [si, sy] of [-0.04 * S, 0.14 * S].entries()) {
        const strap = makeMesh(`turb_vane_strap_${si + 1}`, vaneStrapGeo, matCopper);
        strap.position.set(0, L.nacelleMidY + sy, tailEndZ + 0.22 * S);
        yawPivot.add(strap);
    }
    vaneStrapGeo.dispose();

    mountSurfaceDecal('turb_vane_arrow_l', tailVane, matVaneDecal, [0.34 * S, 0.17 * S], {
        face: '+x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: yawPivot
    });
    mountSurfaceDecal('turb_vane_arrow_r', tailVane, matVaneDecal, [0.34 * S, 0.17 * S], {
        face: '-x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: yawPivot
    });

    // 7. Continuous Spinning Rotor Hub & Improvised Airfoil Blades (rotor_pivot, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.nacelleMidY, L.hubZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.052 * S, -0.18 * S],
        [0.052 * S, -0.07 * S],
        [L.rHub, -0.07 * S],
        [L.rHub * 1.04, 0.04 * S],
        [L.rHub * 0.78, 0.16 * S],
        [L.rHub * 0.32, 0.24 * S],
        [0, 0.26 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('turb_rotor_spinner', spinnerGeo, matRotorMetal)));
    spinnerGeo.dispose();

    const bladeStations = [
        { t: 0.0, profile: 'airfoil', chord: 0.16 * S, thickness: 0.042 * S, twistDeg: 18 },
        { t: 0.28, profile: 'airfoil', chord: 0.23 * S, thickness: 0.038 * S, twistDeg: 12 },
        { t: 0.68, profile: 'airfoil', chord: 0.18 * S, thickness: 0.028 * S, twistDeg: 7 },
        { t: 1.0, profile: 'airfoil', chord: 0.105 * S, thickness: 0.018 * S, twistDeg: 3 }
    ];
    const bladePath = [
        [0, L.rHub + 0.08 * S, 0],
        [0, L.rHub + L.bladeLen * 0.36, 0.015 * S],
        [0, L.rHub + L.bladeLen * 0.72, 0.022 * S],
        [0, L.rHub + L.bladeLen, 0.018 * S]
    ];
    const bladeGeo = makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0]
    });
    const clampGeo = makeRoundedBox(0.085 * S, 0.14 * S, 0.078 * S, 0.014 * S, 1, 2.5);
    const patchGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.5);

    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b * Math.PI * 2) / L.bladeCount;
        const bladeHolder = makeGroup(`turb_blade_arm_${b + 1}`);
        bladeHolder.rotation.z = ang;
        rotorPivot.add(bladeHolder);

        const clampBracket = makeMesh(`turb_blade_clamp_${b + 1}`, clampGeo, matRotorMetal);
        clampBracket.position.set(0, L.rHub + 0.03 * S, 0);
        bladeHolder.add(clampBracket);

        makeStrutBetween(
            `turb_blade_spar_${b + 1}`,
            [0, L.rHub - 0.02 * S, 0],
            [0, L.rHub + L.bladeLen * 0.54, 0.012 * S],
            [0.024 * S, 0.016 * S],
            matRotorMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: bladeHolder }
        );

        bladeHolder.add(makeMesh(`turb_blade_foil_${b + 1}`, bladeGeo, matBlade));

        const patch = makeMesh(`turb_blade_patch_${b + 1}`, patchGeo, matRotorMetal);
        patch.position.set(0, L.rHub + L.bladeLen * (0.44 + (b % 2) * 0.12), 0.018 * S);
        patch.rotation.y = 0.16;
        bladeHolder.add(patch);
    }
    bladeGeo.dispose();
    clampGeo.dispose();
    patchGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.43 * S, L.plinthH + 0.52 * S, 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [hasBatteryBank ? 0.68 * S : 0.16 * S, L.plinthH + 0.44 * S, hasBatteryBank ? 0.02 * S : 0.0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_status', yawPivot, [0.11 * S, L.nacelleMidY + L.nacelleH * 0.5 + 0.21 * S, -0.22 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_turbine_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_turbine_mast', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthH + L.towerH * 0.5, 0], radius: 0.22 * S, height: L.towerH, axis: 'y', layer: 'mechanism'
    });
    addCollider({
        name: 'col_turbine_nacelle', type: 'box', parentNode: yawPivot,
        center: [0, L.nacelleMidY + 0.04 * S, -0.18 * S], halfExtents: [0.28 * S, 0.26 * S, 0.92 * S], layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}