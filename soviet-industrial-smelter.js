// Asset: soviet_industrial_smelter | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'soviet_industrial_smelter',
    name: 'Soviet Industrial Smelter',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'furnace_hearth'],
    sceneTags: ['smelter', 'furnace', 'soviet', 'factory', 'foundry', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_olive', options: ['soviet_olive', 'foundry_iron', 'red_october'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasValveManifold: { type: 'boolean', group: 'structure', default: true },
        hasSlagTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soviet Olive Foundry', values: { colorway: 'soviet_olive', accentColor: '', teethCount: 12, hasValveManifold: true, hasSlagTrough: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Blast Unit', values: { colorway: 'foundry_iron', accentColor: '', teethCount: 8, hasValveManifold: false, hasSlagTrough: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Red October', values: { colorway: 'red_october', accentColor: '', teethCount: 16, hasValveManifold: true, hasSlagTrough: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Molten Shift', values: { colorway: 'soviet_olive', accentColor: '#FF6A00', teethCount: 14, hasValveManifold: true, hasSlagTrough: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Iron Manifold Rig', values: { colorway: 'foundry_iron', accentColor: '#FFB300', teethCount: 10, hasValveManifold: true, hasSlagTrough: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['soviet_slag_cart', 'soviet_overhead_crane', 'soviet_blast_pipe_manifold', 'soviet_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_olive', 'foundry_iron', 'red_october'], 'soviet_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasValveManifold = options.hasValveManifold !== undefined ? Boolean(options.hasValveManifold) : true;
    const hasSlagTrough = options.hasSlagTrough !== undefined ? Boolean(options.hasSlagTrough) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasValveManifold, hasSlagTrough, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        soviet_olive: { body: '#4E5D4E', iron: '#353B42', trim: '#B83636', gear: '#C9A255', concrete: '#5E636A', glow: '#FF7A1A' },
        foundry_iron: { body: '#454D57', iron: '#2C3138', trim: '#D18A2E', gear: '#B4C0CC', concrete: '#565B63', glow: '#FF9E2C' },
        red_october: { body: '#8C3535', iron: '#333840', trim: '#D6A445', gear: '#C8B078', concrete: '#5A5E66', glow: '#FF5E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.66 * S,
        plinthH: 0.20 * S,
        plinthD: 1.38 * S,
        drumY0: 0.19 * S,
        drumH: 1.26 * S,
        rDrum: 0.56 * S,
        drumZ: -0.06 * S,
        fireboxW: 0.78 * S,
        fireboxH: 0.66 * S,
        fireboxD: 0.34 * S,
        fireboxY: 0.56 * S,
        fireboxZ: 0.44 * S,
        stackX: -0.56 * S,
        stackZ: -0.34 * S,
        stackH: 1.48 * S,
        rStack: 0.19 * S,
        gearX: 0.62 * S,
        gearY: 0.72 * S,
        gearZ: 0.30 * S,
        rGear: 0.31 * S,
        portY: 0.86 * S,
        rValve: 0.15 * S,
        rGauge: 0.11 * S,
        teethCount,
        hasValveManifold,
        hasSlagTrough
    });

    const matConcrete = makeMat('mat_smelter_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_smelter_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_smelter_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_smelter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.48
    });
    const matGearZ = makeMat('mat_smelter_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_smelter_rotor', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_smelter_beacon', 'emissive_core', {
        color: '#FF3B30', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.60
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smelter_concrete) matByName.mat_smelter_concrete.color.set(p.concrete);
        if (matByName.mat_smelter_body) matByName.mat_smelter_body.color.set(p.body);
        if (matByName.mat_smelter_iron) matByName.mat_smelter_iron.color.set(p.iron);
        if (matByName.mat_smelter_trim) matByName.mat_smelter_trim.color.set(p.trim);
        if (matByName.mat_smelter_gear) matByName.mat_smelter_gear.color.set(p.gear);
        if (matByName.mat_smelter_rotor) matByName.mat_smelter_rotor.color.set(p.gear);
        if (matByName.mat_smelter_molten) {
            matByName.mat_smelter_molten.color.set(g);
            setDayEmissive(matByName.mat_smelter_molten, g, 0.85);
            setNightEmissive(matByName.mat_smelter_molten, g, 1.75);
        }
    });

    const bodyColGroup = makeGroup('smelter_body_bounds');
    const stackColGroup = makeGroup('smelter_stack_bounds');
    animGroup.add(bodyColGroup, stackColGroup);

    // 1. Stepped Reinforced Concrete Plinth & Anchor Pads
    const plinth = markNamedPart(makeMesh('smelter_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.45)), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    bodyColGroup.add(plinth);

    const upperPad = makeMesh('smelter_iron_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, 0.06 * S, L.plinthD - 0.14 * S, 0.018 * S, 2, 2.5)), matIron);
    upperPad.position.set(0, L.plinthH + 0.025 * S, 0);
    bodyColGroup.add(upperPad);

    const anchorGeo = makeRoundedBox(0.09 * S, 0.045 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const anchor = makeMesh(`smelter_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matIron);
            anchor.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.018 * S, sz * (L.plinthD * 0.41));
            animGroup.add(anchor);
        }
    }
    anchorGeo.dispose();

    // 2. Primary Blast Furnace Drum (Watertight Lathe) + Dome Cap + Riveted Steel Bands
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.06, 0.12 * S],
        [L.rDrum, 0.16 * S],
        [L.rDrum * 0.98, L.drumH * 0.72],
        [L.rDrum * 0.84, L.drumH * 0.92],
        [L.rDrum * 0.68, L.drumH],
        [0, L.drumH]
    ], 22));
    const furnaceDrum = markNamedPart(makeMesh('smelter_furnace_drum', drumGeo, matBody));
    furnaceDrum.position.set(0, L.drumY0, L.drumZ);
    bodyColGroup.add(furnaceDrum);
    drumGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 0.72, 0],
        [L.rDrum * 0.72, 0.08 * S],
        [L.rDrum * 0.54, 0.19 * S],
        [L.rDrum * 0.30, 0.24 * S],
        [0, 0.25 * S]
    ], 20));
    const furnaceCrown = markNamedPart(makeMesh('smelter_furnace_crown', crownGeo, matIron));
    furnaceCrown.position.set(0, L.drumY0 + L.drumH - 0.02 * S, L.drumZ);
    bodyColGroup.add(furnaceCrown);
    crownGeo.dispose();

    const bandYFracs = [0.22, 0.54, 0.78];
    const bandRadii = [L.rDrum * 1.03, L.rDrum * 1.01, L.rDrum * 0.95];
    for (let i = 0; i < bandYFracs.length; i++) {
        const rBand = bandRadii[i];
        const bandGeo = makeLatheProfile([
            [rBand - 0.04 * S, 0],
            [rBand + 0.025 * S, 0],
            [rBand + 0.025 * S, 0.075 * S],
            [rBand - 0.04 * S, 0.075 * S]
        ], 22);
        const band = makeMesh(`smelter_drum_band_${i + 1}`, bandGeo, i === 1 ? matTrim : matIron);
        band.position.set(0, L.drumY0 + L.drumH * bandYFracs[i], L.drumZ);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Rivet Ring around Middle Accent Band
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 7, 6);
    for (let r = 0; r < 10; r++) {
        const ang = (r / 10) * Math.PI * 2 + 0.18;
        const riv = makeMesh(`smelter_band_rivet_${r + 1}`, rivetGeo, matIron, false);
        riv.position.set(Math.sin(ang) * (L.rDrum * 1.032), L.drumY0 + L.drumH * 0.54 + 0.038 * S, L.drumZ + Math.cos(ang) * (L.rDrum * 1.032));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Heavy Vertical Structural Buttress Ribs (4 radial gussets around drum)
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.86 * S, 0.18 * S, 0.018 * S, 1, 2.5));
    const gussetAngles = [Math.PI * 0.24, -Math.PI * 0.24, Math.PI * 0.76, -Math.PI * 0.76];
    for (let g = 0; g < gussetAngles.length; g++) {
        const ang = gussetAngles[g];
        const gusset = makeMesh(`smelter_drum_buttress_${g + 1}`, gussetGeo, matIron);
        gusset.position.set(Math.sin(ang) * (L.rDrum * 0.94), L.drumY0 + 0.44 * S, L.drumZ + Math.cos(ang) * (L.rDrum * 0.94));
        gusset.rotation.y = ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 3. Front Recessed Molten Hearth Firebox + Grate Bars + Serial Plate Decal
    const fireboxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.fireboxW, L.fireboxH, L.fireboxD, 0.095 * S, 0.11 * S, 0.022 * S, { upAxis: '+z' }));
    const firebox = markNamedPart(makeMesh('smelter_hearth_firebox', fireboxGeo, matIron));
    firebox.position.set(0, L.fireboxY, L.fireboxZ);
    bodyColGroup.add(firebox);
    fireboxGeo.dispose();

    const moltenCoreGeo = makeRoundedBox(L.fireboxW - 0.21 * S, L.fireboxH - 0.21 * S, 0.05 * S, 0.012 * S, 1, 2.4);
    const moltenCore = markNamedPart(makeMesh('smelter_molten_core', moltenCoreGeo, matMolten, false));
    moltenCore.position.set(0, L.fireboxY, L.fireboxZ + L.fireboxD * 0.5 - 0.085 * S);
    animGroup.add(moltenCore);
    moltenCoreGeo.dispose();

    const grateGeo = makeRoundedBox(0.034 * S, L.fireboxH - 0.17 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let b = -2; b <= 2; b++) {
        const bar = makeMesh(`smelter_hearth_grate_${b + 3}`, grateGeo, matIron);
        bar.position.set(b * 0.105 * S, L.fireboxY, L.fireboxZ + L.fireboxD * 0.5 - 0.038 * S);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    // Overhead Firebox Hood Canopy + Stencil Nameplate
    const hoodApron = markNamedPart(makeMesh('smelter_firebox_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW + 0.06 * S, 0.17 * S, 0.30 * S, 0.022 * S, 2, 2.5)), matBody));
    hoodApron.position.set(0, L.fireboxY + L.fireboxH * 0.5 + 0.075 * S, L.fireboxZ - 0.02 * S);
    animGroup.add(hoodApron);

    const matStencil = makeCanvasDecal('mat_smelter_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D6A445';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        // Hazard corner stripes
        ctx2d.fillStyle = '#D6A445';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(16 + i * 22, h - 28, 12, 14);
            ctx2d.fillRect(w - 104 + i * 22, h - 28, 12, 14);
        }
        // Geometric 5-point foundry star emblem
        ctx2d.fillStyle = '#C93B3B';
        const cx = 66; const cy = h * 0.44; const rOut = 28; const rIn = 12;
        ctx2d.beginPath();
        for (let p = 0; p < 10; p++) {
            const r = p % 2 === 0 ? rOut : rIn;
            const a = -Math.PI * 0.5 + (p * Math.PI) / 5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (p === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#ECE6D8';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-48 SMELTER', 112, h * 0.44, w - 134);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.12 });
    mountSurfaceDecal('smelter_serial_plate', hoodApron, matStencil, [0.58 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Optional Front Pouring Spout & Slag Trough (Structure Knob 1)
    if (hasSlagTrough) {
        const spoutLip = markNamedPart(makeMesh('smelter_pouring_spout', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, 0.24 * S, 0.016 * S, 1, 2.5)), matIron));
        spoutLip.position.set(0, L.fireboxY - L.fireboxH * 0.5 - 0.02 * S, L.fireboxZ + L.fireboxD * 0.5 + 0.07 * S);
        spoutLip.rotation.x = 0.22;
        animGroup.add(spoutLip);

        const troughShell = markNamedPart(makeMesh('smelter_slag_trough', bakeConvexEdgeHighlight(makeRecessedPanel(0.72 * S, 0.16 * S, 0.34 * S, 0.065 * S, 0.08 * S, 0.016 * S, { upAxis: '+y' })), matConcrete));
        troughShell.position.set(0, L.plinthH + 0.075 * S, L.plinthD * 0.5 - 0.04 * S);
        bodyColGroup.add(troughShell);

        const slagPool = makeMesh('smelter_slag_pool', makeRoundedBox(0.57 * S, 0.036 * S, 0.20 * S, 0.008 * S, 1, 2.4), matMolten, false);
        slagPool.position.set(0, L.plinthH + 0.105 * S, L.plinthD * 0.5 - 0.04 * S);
        animGroup.add(slagPool);

        const moltenStream = makeMesh('smelter_molten_stream', makeTaperedTube([
            [0, L.fireboxY - L.fireboxH * 0.5 - 0.01 * S, L.fireboxZ + L.fireboxD * 0.5 + 0.14 * S],
            [0, L.plinthH + 0.12 * S, L.plinthD * 0.5 - 0.02 * S]
        ], [0.036 * S, 0.052 * S], 8, 8), matMolten, false);
        animGroup.add(moltenStream);
    }

    // 5. Asymmetric Cantilevered Smokestack (-X / -Z) + Rotary Exhaust Fan (rotor_pivot)
    const stackBase = markNamedPart(makeMesh('smelter_stack_base', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.46 * S, 0.028 * S, 2, 2.5)), matIron));
    stackBase.position.set(L.stackX, L.plinthH + 0.21 * S, L.stackZ);
    stackColGroup.add(stackBase);

    const flueElbow = makeMesh('smelter_flue_duct', makeTaperedTube([
        [-0.28 * S, L.drumY0 + L.drumH * 0.74, L.drumZ - 0.12 * S],
        [L.stackX + 0.02 * S, L.drumY0 + L.drumH * 0.68, L.stackZ + 0.02 * S]
    ], [0.15 * S, 0.14 * S], 10, 12), matIron);
    animGroup.add(flueElbow);

    const stackColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStack * 1.12, 0],
        [L.rStack * 1.04, L.stackH * 0.30],
        [L.rStack * 0.94, L.stackH * 0.88],
        [L.rStack * 1.08, L.stackH * 0.94],
        [L.rStack * 1.08, L.stackH],
        [0, L.stackH]
    ], 18));
    const stackColumn = markNamedPart(makeMesh('smelter_smokestack', stackColGeo, matIron));
    stackColumn.position.set(L.stackX, L.plinthH + 0.40 * S, L.stackZ);
    stackColGroup.add(stackColumn);
    stackColGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const ringGeo = makeLatheProfile([
            [L.rStack * 0.96, 0], [L.rStack * 1.15, 0], [L.rStack * 1.15, 0.05 * S], [L.rStack * 0.96, 0.05 * S]
        ], 18);
        const sRing = makeMesh(`smelter_stack_ring_${s + 1}`, ringGeo, s === 1 ? matTrim : matBody);
        sRing.position.set(L.stackX, L.plinthH + (0.64 + s * 0.38) * S, L.stackZ);
        animGroup.add(sRing);
        ringGeo.dispose();
    }

    // Smokestack Top Exhaust Shroud & Spinning Fan (Y-axis radial AO)
    const stackTopY = L.plinthH + 0.40 * S + L.stackH;
    const shroudGeo = makeLatheProfile([
        [L.rStack * 0.86, 0], [L.rStack * 1.14, 0], [L.rStack * 1.14, 0.16 * S], [L.rStack * 0.86, 0.16 * S]
    ], 18);
    const fanShroud = makeMesh('smelter_exhaust_shroud', shroudGeo, matTrim);
    fanShroud.position.set(L.stackX, stackTopY - 0.02 * S, L.stackZ);
    stackColGroup.add(fanShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.stackX, stackTopY + 0.06 * S, L.stackZ], {
        role: 'exhaust_fan', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.045 * S], [0.058 * S, -0.045 * S], [0.058 * S, 0.045 * S], [0, 0.045 * S]], 12);
    rotorPivot.add(makeMesh('smelter_fan_hub', fanHubGeo, matRotorY));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.052 * S, 0.005 * S, 1, 2.4);
    for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        const bladeHolder = makeGroup(`smelter_fan_blade_arm_${k + 1}`);
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`smelter_fan_blade_${k + 1}`, bladeGeo, matRotorY);
        blade.position.set(0.092 * S, 0, 0);
        blade.rotation.x = 0.36;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Top Warning Beacon on Drum Crown
    const beaconPedestal = makeMesh('smelter_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    beaconPedestal.position.set(0.24 * S, L.drumY0 + L.drumH + 0.13 * S, L.drumZ + 0.14 * S);
    const beaconBulb = markNamedPart(makeMesh('smelter_warning_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matBeacon, false));
    beaconBulb.position.set(0.24 * S, L.drumY0 + L.drumH + 0.205 * S, L.drumZ + 0.14 * S);
    animGroup.add(beaconPedestal, beaconBulb);

    // 6. Side Drive Gearbox (+X) & Primary Rotary Flywheel Gear (gear_pivot, Z-axis radial AO)
    const gearbox = markNamedPart(makeMesh('smelter_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.44 * S, 0.026 * S, 2, 2.5)), matBody));
    gearbox.position.set(L.gearX, L.gearY, L.gearZ - 0.24 * S);
    bodyColGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ + 0.06 * S], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.79, 0.46), 0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('smelter_flywheel_gear', cogGeo, matGearZ)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.075 * S], [0.11 * S, -0.075 * S], [0.11 * S, 0.075 * S], [0, 0.075 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('smelter_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    const axleBridge = makeStrutBetween('smelter_gear_axle', [L.gearX, L.gearY, L.gearZ - 0.14 * S], [L.gearX, L.gearY, L.gearZ + 0.06 * S], 0.055 * S, matIron, { embed: 0.02 * S, parent: animGroup });
    markNamedPart(axleBridge);

    // 7. Rear Heat-Exchanger Manifold, Cooling Fins & Pipe Flanges (Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh('smelter_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.74 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matIron));
    rearManifold.position.set(0.06 * S, L.plinthH + 0.46 * S, L.drumZ - L.rDrum - 0.04 * S);
    bodyColGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.64 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`smelter_cooling_fin_${f + 1}`, finGeo, matBody);
        fin.position.set(0.06 * S, L.plinthH + (0.22 + f * 0.12) * S, L.drumZ - L.rDrum - 0.17 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Standardized Side Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S], [0.115 * S, 0.04 * S], [0.115 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portPipe = makeMesh(`smelter_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        portPipe.rotation.z = -sgn * Math.PI * 0.5;
        portPipe.position.set(sgn * (L.rDrum + 0.02 * S), L.portY, L.drumZ - 0.06 * S);
        animGroup.add(portPipe);
    }
    flangeGeo.dispose();

    // 8. Optional Blast-Air Valve Manifold & Circular Pressure Gauge (Structure Knob 2)
    if (hasValveManifold) {
        const pipeArc = markNamedPart(makeMesh('smelter_blast_pipe', makeTaperedTube([
            [0.36 * S, L.drumY0 + 0.98 * S, L.drumZ + 0.18 * S],
            [0.64 * S, L.drumY0 + 0.98 * S, L.drumZ + 0.18 * S],
            [0.68 * S, L.drumY0 + 0.86 * S, L.drumZ - 0.06 * S],
            [0.64 * S, L.drumY0 + 0.68 * S, L.drumZ - 0.06 * S]
        ], 0.062 * S, 14, 10), matIron));
        animGroup.add(pipeArc);

        // Circular Pressure Gauge Drum + Conformal Circular Decal (clipCircle + shape: 'circle')
        const gaugeCaseGeo = makeLatheProfile([
            [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge * 1.06, -0.03 * S], [L.rGauge * 1.06, 0.03 * S], [L.rGauge, 0.045 * S], [0, 0.045 * S]
        ], 16);
        gaugeCaseGeo.rotateX(Math.PI * 0.5);
        const gaugeCase = markNamedPart(makeMesh('smelter_pressure_gauge', gaugeCaseGeo, matIron));
        gaugeCase.position.set(0.64 * S, L.drumY0 + 1.02 * S, L.drumZ + 0.26 * S);
        animGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_smelter_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5; const cy = h * 0.5;
            ctx2d.fillStyle = '#F2EAD9';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#2B3038';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
            // Red danger zone arc
            ctx2d.strokeStyle = '#C93B3B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -0.45, 0.55); ctx2d.stroke();
            // Tick marks
            ctx2d.strokeStyle = '#22262C';
            ctx2d.lineWidth = 5;
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
                ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#22262C';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ATM', cx, h * 0.76, w * 0.46);
            // Needle
            ctx2d.strokeStyle = '#C93B3B';
            ctx2d.lineWidth = 9;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.16); ctx2d.stroke();
            ctx2d.fillStyle = '#22262C';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
        });
        const dialDiameter = L.rGauge * 1.80;
        mountSurfaceDecal('smelter_gauge_face', gaugeCase, matGaugeDial, [dialDiameter, dialDiameter], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Rotary Valve Handwheel mounted on top of the Blast Manifold
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.64 * S, L.drumY0 + 1.18 * S, L.drumZ + 0.06 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const valveStem = makeStrutBetween('smelter_valve_stem', [0.64 * S, L.drumY0 + 0.98 * S, L.drumZ + 0.06 * S], [0.64 * S, L.drumY0 + 1.18 * S, L.drumZ + 0.06 * S], 0.026 * S, matIron, { embed: 0.015 * S, parent: animGroup });
        markNamedPart(valveStem);

        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        valveRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('smelter_valve_rim', valveRimGeo, matTrim));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('smelter_valve_spoke_1', spokeGeo, matTrim);
        const sp2 = makeMesh('smelter_valve_spoke_2', spokeGeo, matTrim);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.24 * S), L.portY, L.drumZ - 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.24 * S, L.portY, L.drumZ - 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.stackX, stackTopY + 0.16 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(bodyColGroup, { name: 'col_smelter_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stackColGroup, { name: 'col_smelter_stack', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}