// Asset: steel_foundry | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Blast furnace + hearth plinth | Secondary: Drive cogwheel, exhaust turbine, casting trough | Tertiary: Crane ladle, gauges, pipes

export const meta = {
    id: 'steel_foundry',
    name: 'Industrial Steel Foundry',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'smelting_furnace'],
    sceneTags: ['foundry', 'steel', 'furnace', 'factory', 'machinery', 'industrial', 'smelter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forge_iron', options: ['forge_iron', 'hazard_amber', 'cobalt_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasOverheadCrane: { type: 'boolean', group: 'structure', default: true },
        hasSecondaryStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forge Iron Foundry',
            values: { colorway: 'forge_iron', accentColor: '', teethCount: 12, hasOverheadCrane: true, hasSecondaryStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Smelter Unit',
            values: { colorway: 'cobalt_steel', accentColor: '', teethCount: 8, hasOverheadCrane: false, hasSecondaryStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazard Foundry',
            values: { colorway: 'hazard_amber', accentColor: '', teethCount: 16, hasOverheadCrane: true, hasSecondaryStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pour Shift',
            values: { colorway: 'forge_iron', accentColor: '#FF6B1A', teethCount: 12, hasOverheadCrane: true, hasSecondaryStack: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Twin-Stack Cobalt Mill',
            values: { colorway: 'cobalt_steel', accentColor: '#00E5FF', teethCount: 14, hasOverheadCrane: false, hasSecondaryStack: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['molten_ladle_cart', 'industrial_blast_furnace', 'steel_ingot_conveyor', 'factory_overhead_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forge_iron', 'hazard_amber', 'cobalt_steel'], 'forge_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasOverheadCrane = options.hasOverheadCrane !== undefined ? Boolean(options.hasOverheadCrane) : true;
    const hasSecondaryStack = options.hasSecondaryStack !== undefined ? Boolean(options.hasSecondaryStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasOverheadCrane, hasSecondaryStack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forge_iron: { body: '#3A414A', trim: '#6B7480', gear: '#D4A24C', concrete: '#525964', glow: '#FF8A2B' },
        hazard_amber: { body: '#454B54', trim: '#D99B26', gear: '#C8D2DC', concrete: '#464C54', glow: '#FF5E1A' },
        cobalt_steel: { body: '#2F4660', trim: '#8B9EB0', gear: '#E0B45C', concrete: '#4C535E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.forge_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.60 * S,
        baseH: 0.24 * S,
        baseD: 2.10 * S,
        furnaceX: -0.22 * S,
        furnaceZ: -0.18 * S,
        rFurnace: 0.62 * S,
        furnaceH: 1.78 * S,
        rStack: 0.23 * S,
        stackTopY: 3.16 * S,
        rSecStack: 0.19 * S,
        secStackX: 0.68 * S,
        secStackZ: -0.52 * S,
        secStackTopY: 2.68 * S,
        rGear: 0.30 * S,
        rRotor: 0.21 * S,
        gearboxX: -0.92 * S,
        gearboxY: 0.78 * S,
        gearboxZ: -0.18 * S,
        troughX: -0.05 * S,
        troughZ: 0.58 * S,
        craneX: 0.94 * S,
        craneZ: 0.40 * S,
        craneBoomY: 2.38 * S,
        ladleX: 0.34 * S,
        ladleY: 1.24 * S,
        rLadle: 0.24 * S,
        portY: 0.78 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matConcrete = makeMat('mat_foundry_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matCastIron = makeMat('mat_foundry_iron', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrimSteel = makeMat('mat_foundry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matBrassGear = makeMat('mat_foundry_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorSteel = makeMat('mat_foundry_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_foundry_hardware', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMolten = makeMat('mat_foundry_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlass = makeMat('mat_foundry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });

    registerMaterialEffect(matMolten, { pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forge_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foundry_concrete) matByName.mat_foundry_concrete.color.set(p.concrete);
        if (matByName.mat_foundry_iron) matByName.mat_foundry_iron.color.set(p.body);
        if (matByName.mat_foundry_trim) matByName.mat_foundry_trim.color.set(p.trim);
        if (matByName.mat_foundry_gear) matByName.mat_foundry_gear.color.set(p.gear);
        if (matByName.mat_foundry_molten) {
            matByName.mat_foundry_molten.color.set(g);
            setDayEmissive(matByName.mat_foundry_molten, g, 0.65);
            setNightEmissive(matByName.mat_foundry_molten, g, 1.65);
        }
    });

    // ---- Foundation Plinth & Bolts ----
    const plinthCurb = makeMesh('foundry_plinth_curb', makeRoundedBox(L.baseW + 0.16 * S, 0.08 * S, L.baseD + 0.16 * S, 0.02 * S, 1, L.smooth), matCastIron);
    plinthCurb.position.set(0, 0.04 * S, 0);
    animGroup.add(plinthCurb);

    const plinthBase = markNamedPart(makeMesh('foundry_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth)), matConcrete));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const boltGeo = makeRoundedBox(0.075 * S, 0.045 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`foundry_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.016 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- Main Blast Furnace Vessel & Hearth ----
    const hearthGeo = makeLatheProfile([
        [0, 0], [L.rFurnace * 1.12, 0], [L.rFurnace * 1.12, 0.14 * S],
        [L.rFurnace * 1.04, 0.28 * S], [0, 0.28 * S]
    ], 16);
    const hearthPedestal = markNamedPart(makeMesh('foundry_hearth_pedestal', hearthGeo, matConcrete));
    hearthPedestal.position.set(L.furnaceX, L.baseH - 0.02 * S, L.furnaceZ);
    animGroup.add(hearthPedestal);
    hearthGeo.dispose();

    const furnaceBaseY = L.baseH + 0.22 * S;
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFurnace * 0.96, 0],
        [L.rFurnace * 1.02, 0.24 * S],
        [L.rFurnace, 1.06 * S],
        [L.rFurnace * 0.86, 1.48 * S],
        [L.rFurnace * 0.62, L.furnaceH],
        [0, L.furnaceH]
    ], 16));
    const furnaceDrum = markNamedPart(makeMesh('foundry_furnace_drum', drumGeo, matCastIron));
    furnaceDrum.position.set(L.furnaceX, furnaceBaseY, L.furnaceZ);
    animGroup.add(furnaceDrum);
    drumGeo.dispose();

    const bandHeights = [0.30 * S, 0.88 * S, 1.38 * S];
    const bandRadii = [L.rFurnace * 1.04, L.rFurnace * 1.02, L.rFurnace * 0.92];
    for (let i = 0; i < bandHeights.length; i++) {
        const ringGeo = new THREE.TorusGeometry(bandRadii[i], 0.036 * S, 8, 18);
        ringGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`foundry_furnace_band_${i + 1}`, ringGeo, matTrimSteel);
        band.position.set(L.furnaceX, furnaceBaseY + bandHeights[i], L.furnaceZ);
        animGroup.add(band);
        ringGeo.dispose();
    }

    // ---- Furnace Front Slag/Pour Hatch (Proud of Vessel Wall) ----
    const hatchY = furnaceBaseY + 0.44 * S;
    const hatchZ = L.furnaceZ + L.rFurnace + 0.04 * S;
    const furnaceHatch = markNamedPart(makeMesh('foundry_furnace_hatch', makeRecessedPanel(0.46 * S, 0.50 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S), matTrimSteel));
    furnaceHatch.position.set(L.furnaceX, hatchY, hatchZ);
    animGroup.add(furnaceHatch);

    const glowCore = makeMesh('foundry_furnace_glow_core', makeRoundedBox(0.30 * S, 0.34 * S, 0.04 * S, 0.008 * S, 1, 2.4), matMolten, false);
    glowCore.position.set(L.furnaceX, hatchY, hatchZ + 0.015 * S);
    animGroup.add(glowCore);

    const grateGeo = makeRoundedBox(0.34 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4);
    for (let g = 0; g < 3; g++) {
        const bar = makeMesh(`foundry_hatch_grate_${g + 1}`, grateGeo, matCastIron);
        bar.position.set(L.furnaceX, hatchY - 0.10 * S + g * 0.10 * S, hatchZ + 0.068 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const sightGlass = makeMesh('foundry_furnace_sight_glass', makeRoundedBox(0.31 * S, 0.10 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlass, false);
    sightGlass.position.set(L.furnaceX, hatchY + 0.11 * S, hatchZ + 0.052 * S);
    animGroup.add(sightGlass);

    // ---- Pour Spout Chute & Molten Casting Trough ----
    const pourSpout = makeMesh('foundry_pour_spout', makeRoundedBox(0.24 * S, 0.09 * S, 0.36 * S, 0.016 * S, 1, 2.5), matCastIron);
    pourSpout.position.set(L.furnaceX, L.baseH + 0.32 * S, L.furnaceZ + L.rFurnace + 0.12 * S);
    pourSpout.rotation.x = 0.44;
    animGroup.add(pourSpout);

    const castingTrough = markNamedPart(makeMesh('foundry_casting_trough', makeRecessedPanel(1.24 * S, 0.24 * S, 0.64 * S, 0.10 * S, 0.13 * S, 0.02 * S, { face: '+y' }), matConcrete));
    castingTrough.position.set(L.troughX, L.baseH + 0.10 * S, L.troughZ);
    animGroup.add(castingTrough);

    const moltenChannel = makeMesh('foundry_molten_channel', makeRoundedBox(1.00 * S, 0.04 * S, 0.40 * S, 0.010 * S, 1, 2.4), matMolten, false);
    moltenChannel.position.set(L.troughX, L.baseH + 0.145 * S, L.troughZ);
    animGroup.add(moltenChannel);

    // ---- Ingot Cooling Rack (Front Right) ----
    const ingotRack = makeMesh('foundry_ingot_rack', makeRoundedBox(0.52 * S, 0.07 * S, 0.34 * S, 0.014 * S, 1, 2.5), matCastIron);
    ingotRack.position.set(0.86 * S, L.baseH + 0.03 * S, 0.72 * S);
    animGroup.add(ingotRack);

    const ingotGeo = makeRoundedBox(0.20 * S, 0.07 * S, 0.10 * S, 0.014 * S, 1, 2.4, 0.84);
    for (let i = 0; i < 3; i++) {
        const ingot = makeMesh(`foundry_ingot_${i + 1}`, ingotGeo, matHardware);
        const row = i < 2 ? 0 : 1;
        const ix = row === 0 ? (0.75 * S + i * 0.22 * S) : 0.86 * S;
        const iy = L.baseH + 0.095 * S + row * 0.068 * S;
        ingot.position.set(ix, iy, 0.72 * S);
        animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // ---- Primary Smokestack & Rotary Exhaust Turbine (rotor_pivot) ----
    const stackBotY = furnaceBaseY + L.furnaceH - 0.06 * S;
    const stackH = L.stackTopY - stackBotY;
    const mainStackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.25, 0], [L.rStack * 1.05, 0.16 * S],
        [L.rStack, stackH - 0.14 * S], [L.rStack * 1.18, stackH], [0, stackH]
    ], 14);
    const mainStack = markNamedPart(makeMesh('foundry_main_stack', mainStackGeo, matCastIron));
    mainStack.position.set(L.furnaceX, stackBotY, L.furnaceZ);
    animGroup.add(mainStack);
    mainStackGeo.dispose();

    const stackCollarGeo = new THREE.TorusGeometry(L.rStack * 1.12, 0.03 * S, 8, 16);
    stackCollarGeo.rotateX(Math.PI * 0.5);
    const stackCollar = makeMesh('foundry_stack_collar', stackCollarGeo, matTrimSteel);
    stackCollar.position.set(L.furnaceX, stackBotY + stackH * 0.56, L.furnaceZ);
    animGroup.add(stackCollar);
    stackCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.furnaceX, L.stackTopY + 0.05 * S, L.furnaceZ], {
        role: 'exhaust_turbine', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.05 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.06 * S], [0.03 * S, 0.09 * S], [0, 0.09 * S]], 10);
    rotorPivot.add(makeMesh('foundry_rotor_hub', rotorHubGeo, matRotorSteel));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.85, 0.022 * S, 0.075 * S, 0.006 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`foundry_rotor_blade_${b + 1}`, bladeGeo, matRotorSteel);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.52), 0.015 * S, Math.sin(ang) * (L.rRotor * 0.52));
        blade.rotation.y = -ang;
        blade.rotation.x = 0.35;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- Side Blower Gearbox & Spinning Drive Cogwheel (gear_pivot) ----
    const gearbox = markNamedPart(makeMesh('foundry_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.62 * S, 0.54 * S, 0.035 * S, 2, L.smooth)), matCastIron));
    gearbox.position.set(L.gearboxX, L.gearboxY, L.gearboxZ);
    animGroup.add(gearbox);

    const gbLegGeo = makeRoundedBox(0.14 * S, 0.28 * S, 0.44 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-0.14 * S, 0.14 * S]) {
        const leg = makeMesh(`foundry_gearbox_leg_${sx > 0 ? 'in' : 'out'}`, gbLegGeo, matTrimSteel);
        leg.position.set(L.gearboxX + sx, L.baseH + 0.12 * S, L.gearboxZ);
        animGroup.add(leg);
    }
    gbLegGeo.dispose();

    const gbBridge = makeStrutBetween('foundry_gearbox_bridge', [L.gearboxX + 0.18 * S, L.gearboxY, L.gearboxZ], [L.furnaceX - L.rFurnace * 0.82, L.gearboxY, L.furnaceZ], [0.11 * S, 0.11 * S], matTrimSteel, { embed: 0.04 * S, parent: animGroup });
    void gbBridge;

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearboxX, L.gearboxY, L.gearboxZ + 0.34 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('foundry_primary_gear', cogGeo, matBrassGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.08 * S], [0.10 * S, -0.08 * S], [0.10 * S, 0.08 * S], [0, 0.08 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('foundry_gear_hub', gearHubGeo, matCastIron));
    gearHubGeo.dispose();

    // ---- Control Cabinet, Circular Pressure Gauge & Hazard Stencil ----
    const ctrlCab = markNamedPart(makeMesh('foundry_control_cabinet', makeRoundedBox(0.42 * S, 0.84 * S, 0.34 * S, 0.028 * S, 2, L.smooth), matTrimSteel));
    ctrlCab.position.set(-0.98 * S, L.baseH + 0.40 * S, 0.58 * S);
    animGroup.add(ctrlCab);

    const matGauge = makeCanvasDecal('mat_foundry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5E1A';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('foundry_pressure_gauge', ctrlCab, matGauge, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.18 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.116 * S, 0.015 * S, 8, 16);
    const gaugeRim = makeMesh('foundry_gauge_rim', gaugeRimGeo, matHardware);
    gaugeRim.position.set(-0.98 * S, L.baseH + 0.58 * S, 0.58 * S + 0.175 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matStencil = makeCanvasDecal('mat_foundry_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B26';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h); ctx2d.lineTo(sx + 26, h);
            ctx2d.lineTo(sx + 26 + 32, h - 42); ctx2d.lineTo(sx + 32, h - 42);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FOUNDRY-01', w * 0.5, h * 0.48, w - 56);
    }, { width: 512, height: 220, roughness: 0.55 });
    mountSurfaceDecal('foundry_nameplate', ctrlCab, matStencil, [0.34 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const beaconBase = makeMesh('foundry_beacon_base', beaconBaseGeo, matCastIron);
    beaconBase.position.set(-0.98 * S, L.baseH + 0.81 * S, 0.58 * S);
    const statusBeacon = makeMesh('foundry_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matMolten, false);
    statusBeacon.position.set(-0.98 * S, L.baseH + 0.88 * S, 0.58 * S);
    animGroup.add(beaconBase, statusBeacon);
    beaconBaseGeo.dispose();

    // ---- Rear Heat Exchanger Manifold & Cooling Fins (back_34 detail) ----
    const rearManifold = markNamedPart(makeMesh('foundry_rear_manifold', makeRoundedBox(0.84 * S, 0.88 * S, 0.34 * S, 0.03 * S, 2, L.smooth), matCastIron));
    rearManifold.position.set(L.furnaceX, L.baseH + 0.44 * S, L.furnaceZ - L.rFurnace - 0.08 * S);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.72 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`foundry_cooling_fin_${f + 1}`, finGeo, matTrimSteel);
        fin.position.set(L.furnaceX, L.baseH + 0.16 * S + f * 0.14 * S, L.furnaceZ - L.rFurnace - 0.26 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- Flanged Intake & Exhaust Pipe Ports (port_a, port_b) ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const portL = makeMesh('foundry_pipe_flange_l', flangeGeo, matTrimSteel);
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(L.gearboxX - 0.21 * S, L.portY, L.gearboxZ);
    animGroup.add(portL);

    const rightPipe = makeStrutBetween('foundry_right_pipe', [L.furnaceX + L.rFurnace * 0.86, L.portY, L.furnaceZ], [1.14 * S, L.portY, L.furnaceZ], [0.115 * S, 0.115 * S], matCastIron, { embed: 0.04 * S, parent: animGroup });
    void rightPipe;

    const portR = makeMesh('foundry_pipe_flange_r', flangeGeo, matTrimSteel);
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(1.10 * S, L.portY, L.furnaceZ);
    animGroup.add(portR);
    flangeGeo.dispose();

    const pipeSupport = makeMesh('foundry_right_pipe_support', makeRoundedBox(0.16 * S, L.portY - L.baseH + 0.04 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTrimSteel);
    pipeSupport.position.set(0.92 * S, L.baseH + (L.portY - L.baseH) * 0.5 - 0.01 * S, L.furnaceZ);
    animGroup.add(pipeSupport);

    // ---- Structure Option 1: Secondary Scrubber Smokestack & Flue ----
    if (hasSecondaryStack) {
        const secBaseY = L.baseH - 0.02 * S;
        const secH = L.secStackTopY - secBaseY;
        const secStackGeo = makeLatheProfile([
            [0, 0], [L.rSecStack * 1.38, 0], [L.rSecStack * 1.38, 0.34 * S],
            [L.rSecStack * 1.08, 0.52 * S], [L.rSecStack, secH - 0.12 * S],
            [L.rSecStack * 1.16, secH], [0, secH]
        ], 14);
        const secStack = markNamedPart(makeMesh('foundry_secondary_stack', secStackGeo, matCastIron));
        secStack.position.set(L.secStackX, secBaseY, L.secStackZ);
        animGroup.add(secStack);
        secStackGeo.dispose();

        const secCollarGeo = new THREE.TorusGeometry(L.rSecStack * 1.12, 0.026 * S, 8, 16);
        secCollarGeo.rotateX(Math.PI * 0.5);
        for (const cy of [1.28 * S, 2.08 * S]) {
            const sc = makeMesh(`foundry_sec_collar_${cy > 1.5 * S ? 'top' : 'mid'}`, secCollarGeo, matTrimSteel);
            sc.position.set(L.secStackX, cy, L.secStackZ);
            animGroup.add(sc);
        }
        secCollarGeo.dispose();

        const flueGeo = makeTaperedTube([
            [L.furnaceX + L.rFurnace * 0.52, furnaceBaseY + 1.44 * S, L.furnaceZ - 0.12 * S],
            [L.furnaceX + 0.52 * S, furnaceBaseY + 1.64 * S, L.furnaceZ - 0.24 * S],
            [L.secStackX, furnaceBaseY + 1.48 * S, L.secStackZ]
        ], [0.13 * S, 0.12 * S, 0.13 * S], 14, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('foundry_overhead_flue', flueGeo, matTrimSteel)));
        flueGeo.dispose();

        makeStrutBetween('foundry_sec_brace', [L.furnaceX + L.rFurnace * 0.78, L.baseH + 0.96 * S, L.furnaceZ - 0.24 * S], [L.secStackX - 0.10 * S, L.baseH + 0.96 * S, L.secStackZ + 0.08 * S], [0.045 * S, 0.045 * S], matTrimSteel, { embed: 0.04 * S, parent: animGroup });
    }

    // ---- Structure Option 2: Asymmetric Jib Crane & Suspended Molten Ladle ----
    if (hasOverheadCrane) {
        const mastH = L.craneBoomY - L.baseH + 0.12 * S;
        const craneMast = markNamedPart(makeMesh('foundry_crane_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, mastH, 0.20 * S, 0.025 * S, 1, L.smooth)), matTrimSteel));
        craneMast.position.set(L.craneX, L.baseH + mastH * 0.5 - 0.02 * S, L.craneZ);
        animGroup.add(craneMast);

        const mastFoot = makeMesh('foundry_crane_foot', makeRoundedBox(0.34 * S, 0.08 * S, 0.34 * S, 0.016 * S, 1, 2.5), matCastIron);
        mastFoot.position.set(L.craneX, L.baseH + 0.03 * S, L.craneZ);
        animGroup.add(mastFoot);

        const craneBoom = markNamedPart(makeMesh('foundry_crane_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 0.18 * S, 0.022 * S, 1, L.smooth)), matTrimSteel));
        craneBoom.position.set(L.craneX - 0.34 * S, L.craneBoomY, L.craneZ);
        animGroup.add(craneBoom);

        makeStrutBetween('foundry_crane_gusset', [L.craneX - 0.06 * S, L.craneBoomY - 0.56 * S, L.craneZ], [L.craneX - 0.46 * S, L.craneBoomY - 0.06 * S, L.craneZ], [0.045 * S, 0.045 * S], matCastIron, { embed: 0.04 * S, parent: animGroup });

        const trolley = makeMesh('foundry_crane_trolley', makeRoundedBox(0.22 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5), matCastIron);
        trolley.position.set(L.ladleX, L.craneBoomY - 0.12 * S, L.craneZ);
        animGroup.add(trolley);

        for (const sx of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`foundry_hoist_cable_${sx > 0 ? 'l' : 'r'}`, [L.ladleX + sx, L.craneBoomY - 0.18 * S, L.craneZ], [L.ladleX + sx * 2.8, L.ladleY + 0.22 * S, L.craneZ], [0.014 * S, 0.014 * S], matHardware, { embed: 0.03 * S, parent: animGroup });
        }

        const bailBar = makeMesh('foundry_ladle_bail', makeRoundedBox(L.rLadle * 2.25, 0.045 * S, 0.055 * S, 0.010 * S, 1, 2.5), matHardware);
        bailBar.position.set(L.ladleX, L.ladleY + 0.24 * S, L.craneZ);
        animGroup.add(bailBar);

        const ladleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.22 * S], [L.rLadle * 0.78, -0.22 * S],
            [L.rLadle, 0.18 * S], [L.rLadle * 1.08, 0.22 * S],
            [L.rLadle * 0.86, 0.22 * S], [L.rLadle * 0.80, 0.14 * S], [0, 0.14 * S]
        ], 14));
        const craneLadle = markNamedPart(makeMesh('foundry_crane_ladle', ladleGeo, matCastIron));
        craneLadle.position.set(L.ladleX, L.ladleY, L.craneZ);
        animGroup.add(craneLadle);
        ladleGeo.dispose();

        const ladlePool = makeMesh('foundry_ladle_molten_pool', new THREE.CylinderGeometry(L.rLadle * 0.82, L.rLadle * 0.82, 0.03 * S, 12), matMolten, false);
        ladlePool.position.set(L.ladleX, L.ladleY + 0.155 * S, L.craneZ);
        animGroup.add(ladlePool);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.gearboxX - 0.39 * S, L.portY, L.gearboxZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.28 * S, L.portY, L.furnaceZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, castingTrough, ctrlCab, gearbox], { name: 'col_foundry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([furnaceDrum, mainStack], { name: 'col_foundry_furnace', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}