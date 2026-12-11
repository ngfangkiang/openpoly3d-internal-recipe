// Asset: dual_epoxy_syringe | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism (plunger + nozzle cap action)
// SubCategory: openable_container / clinical_lab_pro (Industrial/Medical syringe prop)

export const meta = {
    id: 'dual_epoxy_syringe',
    name: 'Dual Epoxy Syringe',
    pack: 'hospital_clinic',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kinetic_trap_trigger', 'openable_container'],
    sceneTags: ['syringe', 'tool', 'medical', 'clinical', 'fluid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_hazard', options: ['industrial_hazard', 'clinical_sterile', 'toxic_corrosive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluidVolume: { type: 'number', group: 'proportion', default: 0.70, min: 0.10, max: 0.95, step: 0.05 },
        hasNozzleMixer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.1 }, // plunger extension state
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Epoxy Syringe', values: { colorway: 'industrial_hazard', accentColor: '', fluidVolume: 0.70, hasNozzleMixer: true, openAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Syringe', values: { colorway: 'clinical_sterile', accentColor: '', fluidVolume: 0.10, hasNozzleMixer: false, openAmount: 0.05, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Max Capacity Syringe', values: { colorway: 'toxic_corrosive', accentColor: '', fluidVolume: 0.95, hasNozzleMixer: true, openAmount: 0.90, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Glowing Chemical Syringe', values: { colorway: 'toxic_corrosive', accentColor: '#FF3B6B', fluidVolume: 0.80, hasNozzleMixer: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sterile Lab Injector', values: { colorway: 'clinical_sterile', accentColor: '#00E5FF', fluidVolume: 0.50, hasNozzleMixer: true, openAmount: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_iv_drip', 'centrifuge_rotary', 'lab_microscope_pro', 'chemical_hazard_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const colorway = pick(options.colorway, ['industrial_hazard', 'clinical_sterile', 'toxic_corrosive'], 'industrial_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluidVolume = clamp(options.fluidVolume, 0.10, 0.95, 0.70);
    const hasNozzleMixer = options.hasNozzleMixer !== undefined ? Boolean(options.hasNozzleMixer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fluidVolume, hasNozzleMixer, openAmount, nightMode, scale: S });

    // 60-30-10 Color and Roughness Palette Definition
    const PALETTES = {
        industrial_hazard: {
            casing: '#2E333B',      // Matte Dark gray high-durability polymer casing
            barrel: '#EEF5FB',      // Semi-transparent high-impact clear tube
            fluidA: '#FF9E2C',      // Resin A: Amber translucent epoxy
            fluidB: '#D4A24C',      // Hardener B: Deep Honey yellow translucent epoxy
            hardware: '#B8C4D0',    // Bright steel metal collar & screws
            glow: '#00E5FF'         // Diagnostic indicator glow
        },
        clinical_sterile: {
            casing: '#EEF5FB',      // Clean clinical medical-grade white polymer
            barrel: '#EEF5FB',      // Glass-clear sterile syringe barrel
            fluidA: '#2F6FD6',      // Clinical fluid A: Sterile medical blue
            fluidB: '#8FD3F4',      // Clinical fluid B: High-contrast cyan indicator
            hardware: '#EEF5FB',    // Anodized aluminum trim/hardware
            glow: '#FFF2A6'
        },
        toxic_corrosive: {
            casing: '#3A414A',      // Chemical-resistant dark iron frame
            barrel: '#EEF5FB',      // Heavy chemical borosilicate glass
            fluidA: '#56A846',      // Corrosive A: Highly reactive bio-hazard green
            fluidB: '#2E6F40',      // Corrosive B: Acidic dark chemical green
            hardware: '#D4A24C',    // Brass hardware & fittings
            glow: '#FF3B6B'         // Warning strobe hazard red
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLength: 0.80 * S,
        barrelRadius: 0.055 * S,
        barrelLength: 0.42 * S,
        casingWidth: 0.16 * S,
        casingHeight: 0.045 * S,
        casingLength: 0.44 * S,
        plungerStroke: 0.28 * S,
        nozzleLength: 0.12 * S,
        nozzleRadius: 0.016 * S,
        flangeWidth: 0.22 * S,
        flangeLength: 0.02 * S
    });

    // 5-Tier PBR Roughness Ladder Materials
    const matCasing = makeMat('mat_syr_casing', 'primary_surface', { color: pal.casing, roughness: 0.45, metalness: 0.05 });
    const matBarrel = makeMat('mat_syr_barrel', 'glass_clear', { color: pal.barrel, roughness: 0.12, metalness: 0.25, transmission: 0.90, opacity: 0.40, transparent: true, depthWrite: false });
    const matFluidA = makeMat('mat_syr_fluid_a', 'organic_skin', { color: pal.fluidA, roughness: 0.16, metalness: 0.10, transmission: 0.60, opacity: 0.85, transparent: true });
    const matFluidB = makeMat('mat_syr_fluid_b', 'organic_skin', { color: pal.fluidB, roughness: 0.16, metalness: 0.10, transmission: 0.60, opacity: 0.85, transparent: true });
    const matHardware = makeMat('mat_syr_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_syr_rubber', 'secondary_trim', { color: '#1B1E22', roughness: 0.74, metalness: 0.04, microKind: 'rubber' });
    const matGlow = makeMat('mat_syr_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_syr_casing) matByName.mat_syr_casing.color.set(p.casing);
        if (matByName.mat_syr_barrel) matByName.mat_syr_barrel.color.set(p.barrel);
        if (matByName.mat_syr_fluid_a) matByName.mat_syr_fluid_a.color.set(p.fluidA);
        if (matByName.mat_syr_fluid_b) matByName.mat_syr_fluid_b.color.set(p.fluidB);
        if (matByName.mat_syr_hardware) matByName.mat_syr_hardware.color.set(p.hardware);
        if (matByName.mat_syr_glow) {
            matByName.mat_syr_glow.color.set(g);
            setDayEmissive(matByName.mat_syr_glow, g, 0.35);
            setNightEmissive(matByName.mat_syr_glow, g, 1.80);
        }
    });

    // Outer Main Structural Bracket / Cradle (Holds the two parallel tubes side by side)
    const baseCradle = markNamedPart(makeMesh('syringe_base_cradle', makeRecessedPanel(L.casingWidth, L.casingHeight, L.casingLength, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }), matCasing));
    baseCradle.position.set(0, L.casingHeight * 0.5, 0);
    animGroup.add(baseCradle);

    // Rear Finger Grip / Winged Flange (Mounts at the rear of the casing)
    const flangeMesh = makeMesh('syringe_rear_flange', makeRoundedBox(L.flangeWidth, L.casingHeight * 1.15, L.flangeLength, 0.008 * S, 2, 2.3), matCasing);
    flangeMesh.position.set(0, L.casingHeight * 0.5, -L.casingLength * 0.5 - L.flangeLength * 0.5);
    animGroup.add(flangeMesh);

    // Dual Parallel Barrels
    const bOffset = L.barrelRadius * 1.08; // spacing factor for parallel setup
    const fluidLen = L.barrelLength * fluidVolume;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'a' : 'b';
        const barrelX = sx * bOffset;

        // Glass Cylindrical Barrel
        const barrelGeo = makeLatheProfile([
            [L.barrelRadius * 0.90, -0.004 * S],
            [L.barrelRadius, 0],
            [L.barrelRadius, L.barrelLength],
            [L.barrelRadius * 0.92, L.barrelLength],
            [0, L.barrelLength]
        ], 12);
        const barrelMesh = makeMesh(`syringe_barrel_${tag}`, barrelGeo, matBarrel);
        barrelMesh.position.set(barrelX, L.casingHeight * 0.5, -L.casingLength * 0.5 + 0.04 * S);
        barrelMesh.rotation.x = Math.PI * 0.5; // align along Z-axis
        animGroup.add(barrelMesh);

        // Fluid Content inside the barrel
        if (fluidLen > 0.005 * S) {
            const fluidMat = sx > 0 ? matFluidA : matFluidB;
            const fluidGeo = makeLatheProfile([
                [0, 0],
                [L.barrelRadius * 0.95, 0],
                [L.barrelRadius * 0.95, fluidLen],
                [0, fluidLen]
            ], 10);
            const fluidMesh = makeMesh(`syringe_fluid_${tag}`, fluidGeo, fluidMat);
            fluidMesh.position.set(barrelX, L.casingHeight * 0.5, -L.casingLength * 0.5 + 0.04 * S);
            fluidMesh.rotation.x = Math.PI * 0.5;
            animGroup.add(fluidMesh);
            fluidGeo.dispose();
        }
        barrelGeo.dispose();

        // Front Metal Cap / Collar for each barrel
        const collarGeo = makeLatheProfile([
            [L.barrelRadius, 0],
            [L.barrelRadius * 1.06, 0.012 * S],
            [L.barrelRadius * 0.95, 0.024 * S],
            [L.barrelRadius * 0.50, 0.032 * S],
            [0, 0.032 * S]
        ], 10);
        const collarMesh = makeMesh(`syringe_collar_${tag}`, collarGeo, matHardware);
        collarMesh.position.set(barrelX, L.casingHeight * 0.5, -L.casingLength * 0.5 + L.barrelLength + 0.04 * S);
        collarMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(collarMesh);
        collarGeo.dispose();
    }

    // Single unified Plunger mechanism (Slider motion along Z-axis)
    const plungerY = L.casingHeight * 0.5;
    const plungerPivotZ = -L.casingLength * 0.5 - L.flangeLength;
    const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_main_pivot', animGroup, [0, plungerY, plungerPivotZ], {
        role: 'plunger_push', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.plungerStroke * (1.0 - openAmount), 0] }, defaultOpenRatio: openAmount
    }));

    const plungerOff = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', { pos: [0, 0, -L.plungerStroke * (1.0 - openAmount)] });

    // Unified plunger thumb ring/plate (V-shape bridging the dual shafts)
    const pusherPlate = makeMesh('syringe_pusher_plate', makeRoundedBox(L.casingWidth * 1.25, L.casingHeight * 1.20, 0.025 * S, 0.008 * S, 2, 2.4), matCasing);
    pusherPlate.position.set(0, 0, -0.01 * S);
    plungerOff.add(pusherPlate);

    // Ergonomic tactile push loop / handle
    const loopGeo = makeLatheProfile([
        [0.028 * S, -0.015 * S],
        [0.036 * S, 0],
        [0.028 * S, 0.015 * S]
    ], 10);
    const pushLoop = makeMesh('syringe_push_loop', loopGeo, matHardware);
    pushLoop.rotation.z = Math.PI * 0.5;
    pushLoop.position.set(0, 0, -0.03 * S);
    plungerOff.add(pushLoop);
    loopGeo.dispose();

    // Dual Shafts/Rods driving inside the barrels
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'a' : 'b';
        const barrelX = sx * bOffset;
        const rodLength = L.barrelLength + L.plungerStroke;

        // Quad-wing reinforcement shaft shape
        const shaftCrossX = makeRoundedBox(0.012 * S, L.barrelRadius * 1.30, rodLength, 0.002 * S, 1, 2.1);
        const shaftCrossY = makeRoundedBox(L.barrelRadius * 1.30, 0.012 * S, rodLength, 0.002 * S, 1, 2.1);
        const rodMeshX = makeMesh(`syringe_shaft_x_${tag}`, shaftCrossX, matCasing);
        const rodMeshY = makeMesh(`syringe_shaft_y_${tag}`, shaftCrossY, matCasing);

        rodMeshX.position.set(barrelX, 0, rodLength * 0.5);
        rodMeshY.position.set(barrelX, 0, rodLength * 0.5);

        // Black Rubber Gasket / Plunger Tip at the end of each shaft
        const gasketGeo = makeLatheProfile([
            [0, 0],
            [L.barrelRadius * 0.94, 0],
            [L.barrelRadius * 0.94, 0.02 * S],
            [L.barrelRadius * 0.90, 0.03 * S],
            [0, 0.03 * S]
        ], 10);
        const gasketMesh = makeMesh(`syringe_gasket_${tag}`, gasketGeo, matRubber);
        gasketMesh.position.set(barrelX, 0, rodLength);
        gasketMesh.rotation.x = Math.PI * 0.5;

        plungerOff.add(rodMeshX, rodMeshY, gasketMesh);
        gasketGeo.dispose();
    }

    // Front Y-Shape Nozzle / Blending Manifold assembly
    const nozzleCenterZ = -L.casingLength * 0.5 + L.barrelLength + 0.07 * S;
    makeStrutBetween('nozzle_manifold_l', [-bOffset, plungerY, nozzleCenterZ], [0, plungerY, nozzleCenterZ + 0.04 * S], L.nozzleRadius, matCasing, { parent: animGroup });
    makeStrutBetween('nozzle_manifold_r', [bOffset, plungerY, nozzleCenterZ], [0, plungerY, nozzleCenterZ + 0.04 * S], L.nozzleRadius, matCasing, { parent: animGroup });

    // Interactive Nozzle Tip / Mixer Adapter
    const nozzleTipGeo = makeLatheProfile([
        [L.nozzleRadius, 0],
        [L.nozzleRadius * 0.85, 0.02 * S],
        [L.nozzleRadius * 0.50, 0.06 * S],
        [L.nozzleRadius * 0.40, L.nozzleLength],
        [0, L.nozzleLength]
    ], 10);
    const nozzleTipMesh = makeMesh('syringe_nozzle_tip', nozzleTipGeo, matCasing);
    nozzleTipMesh.position.set(0, plungerY, nozzleCenterZ + 0.038 * S);
    nozzleTipMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(nozzleTipMesh);
    nozzleTipGeo.dispose();

    // Dual-component static mixing nozzle accessory (Optional via structure parameter)
    if (hasNozzleMixer) {
        const mixerLength = 0.18 * S;
        const mixerRadius = L.nozzleRadius * 0.55;
        // Ribbed mixer shell
        const mixerGeo = makeLatheProfile([
            [mixerRadius * 1.15, 0],
            [mixerRadius, 0.012 * S],
            [mixerRadius * 0.85, mixerLength * 0.70],
            [mixerRadius * 0.45, mixerLength],
            [0, mixerLength]
        ], 8);
        const mixerMesh = makeMesh('syringe_static_mixer', mixerGeo, matBarrel);
        mixerMesh.position.set(0, plungerY, nozzleCenterZ + 0.038 * S + L.nozzleLength - 0.012 * S);
        mixerMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(mixerMesh);
        mixerGeo.dispose();

        // Internal helical mixing blade
        const spiralGeo = makeLatheProfile([
            [0, 0],
            [mixerRadius * 0.70, 0],
            [mixerRadius * 0.70, mixerLength * 0.88],
            [0, mixerLength * 0.88]
        ], 6, [1, 1, 1], 15);
        const spiralMesh = makeMesh('syringe_mixer_spiral', spiralGeo, matHardware);
        spiralMesh.position.set(0, plungerY, nozzleCenterZ + 0.038 * S + L.nozzleLength - 0.01 * S);
        spiralMesh.rotation.set(Math.PI * 0.5, 0, 4.5); // helical spin
        animGroup.add(spiralMesh);
        spiralGeo.dispose();
    }

    // Tertiary details & Branding Decals (e.g. volumetric scale lines & warning logo)
    const scaleDecalMat = makeCanvasDecal('decal_volumetric_scale', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        // Draw scale ticks
        for (let i = 0; i <= 10; i++) {
            const y = h * 0.10 + (h * 0.80) * (i / 10);
            ctx.beginPath();
            ctx.moveTo(w * 0.15, y);
            ctx.lineTo(w * (i % 5 === 0 ? 0.65 : 0.40), y);
            ctx.stroke();
            if (i % 5 === 0) {
                ctx.font = 'bold 20px sans-serif';
                ctx.fillText(`${(10 - i) * 10}%`, w * 0.72, y + 7, w * 0.25);
            }
        }
    }, { width: 128, height: 512, transparent: true });

    const hazardLogoMat = makeCanvasDecal('decal_industrial_logo', (ctx, w, h) => {
        // Caution stripes
        ctx.fillStyle = '#FF3B6B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w * 0.35, 0);
        ctx.lineTo(0, h);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.65, 0);
        ctx.lineTo(w, 0);
        ctx.lineTo(w * 0.35, h);
        ctx.fill();
    }, { width: 256, height: 64, transparent: false });

    // Mount graduation markings to the outer face of both barrels
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'a' : 'b';
        const bX = sx * bOffset;
        const barrelAnchor = makeMesh(`barrel_anchor_${tag}`, new THREE.BoxGeometry(0.01 * S, 0.01 * S, 0.01 * S), matCasing);
        barrelAnchor.position.set(bX, L.casingHeight * 0.5 + L.barrelRadius - 0.001 * S, -L.casingLength * 0.5 + L.barrelLength * 0.5 + 0.04 * S);
        barrelAnchor.visible = false;
        animGroup.add(barrelAnchor);

        mountSurfaceDecal(`decal_scale_${tag}`, barrelAnchor, scaleDecalMat, [L.barrelRadius * 1.20, L.barrelLength * 0.75], {
            face: '+y', shape: 'rect', surfaceOffset: 0.002
        });
    }

    // Mount a hazard warning logo on top of the base structural bracket
    const topCasingAnchor = makeMesh('top_casing_anchor', new THREE.BoxGeometry(0.01 * S, 0.01 * S, 0.01 * S), matCasing);
    topCasingAnchor.position.set(0, L.casingHeight, L.casingLength * 0.20);
    topCasingAnchor.visible = false;
    animGroup.add(topCasingAnchor);

    mountSurfaceDecal('decal_hazard_warning', topCasingAnchor, hazardLogoMat, [L.casingWidth * 0.75, L.casingHeight * 0.50], {
        face: '+y', shape: 'rect', surfaceOffset: 0.002
    });

    // Decorative Diagnostic Status LED
    const statusLed = makeMesh('syringe_status_led', makeRoundedBox(0.016 * S, 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow);
    statusLed.position.set(-L.casingWidth * 0.35, L.casingHeight + 0.001 * S, L.casingLength * 0.35);
    animGroup.add(statusLed);

    // Standard Asset Sockets
    addSocket('nozzle_output_tip', animGroup, [0, plungerY, nozzleCenterZ + L.nozzleLength + 0.04 * S], [0, 0, 0], { accepts: ['fluid_effect', 'prop_micro'] });
    addSocket('pusher_plate_back', plungerOff, [0, 0, -0.02 * S], [0, 0, 0], { accepts: ['character_hand', 'connector_cable'] });

    addAutoCollider(animGroup, { name: 'col_syringe_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}