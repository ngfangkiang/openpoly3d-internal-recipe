// Asset: space_perimeter_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular sci-fi perimeter containment fence with armored skirt, plasma rails, and configurable security crown.
export const meta = {
    id: 'space_perimeter_fence',
    name: 'Space Perimeter Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['space', 'scifi', 'perimeter', 'fence', 'barrier', 'modular', 'colony', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'lunar_slate', 'mars_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        beamRows: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'angled_deflector', options: ['angled_deflector', 'beacon_array', 'flat_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Deflector Fence', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.2, beamRows: 3, topTrimStyle: 'angled_deflector', nightMode: false } },
        compact_min: { label: 'Low Lunar Barrier', values: { colorway: 'lunar_slate', accentColor: '', wallHeight: 1.8, beamRows: 2, topTrimStyle: 'flat_cap', nightMode: false } },
        grand_max: { label: 'High Mars Containment', values: { colorway: 'mars_hazard', accentColor: '', wallHeight: 2.8, beamRows: 4, topTrimStyle: 'angled_deflector', nightMode: false } },
        night_or_state: { label: 'Active Night Perimeter', values: { colorway: 'orbital_white', accentColor: '#00E5FF', wallHeight: 2.4, beamRows: 3, topTrimStyle: 'beacon_array', nightMode: true } },
        alt_silhouette: { label: 'Sensor Beacon Grid', values: { colorway: 'lunar_slate', accentColor: '#FF9E2C', wallHeight: 2.6, beamRows: 4, topTrimStyle: 'beacon_array', nightMode: false } }
    },
    relatedAssets: ['space_perimeter_gate', 'orbital_watchtower', 'colony_airlock_wall', 'laser_turret_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'lunar_slate', 'mars_hazard'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 2.8, 2.2);
    const beamRows = clampInt(options.beamRows, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['angled_deflector', 'beacon_array', 'flat_cap'], 'angled_deflector');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, beamRows, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE3EC', frame: '#47505E', curb: '#6C7582', metal: '#B8C4D0', stripe: '#E59A2B', energy: '#00E5FF', glass: '#7CE8FF' },
        lunar_slate: { hull: '#687384', frame: '#38404C', curb: '#525A66', metal: '#AEB9C6', stripe: '#3FA7D6', energy: '#3FB950', glass: '#7AE8A0' },
        mars_hazard: { hull: '#C66742', frame: '#3F3A3A', curb: '#6B5C54', metal: '#B5BCC4', stripe: '#F2B632', energy: '#FF9E2C', glass: '#FFCC7A' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const energyHex = resolveHex(accentColor, pal.energy);
    const smooth = clamp(roleProfile.smoothness, 2.15, 2.6, 2.4);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: wallHeight,
        curbH: 0.24,
        curbD: 0.34,
        skirtH: 0.56,
        skirtD: 0.16,
        pylonW: 0.22,
        pylonD: 0.24,
        pylonX: 0.87,
        innerSpanW: 1.56,
        beamRows,
        rBeam: 0.017,
        rBolt: 0.014,
        rEmitter: 0.032,
        rBeacon: 0.068
    });

    const matCurb = makeMat('mat_fence_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.fenceH], weathering: 'subtle'
    });
    const matHull = makeMat('mat_fence_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, aoYRange: [0, L.fenceH], microTexture: true, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_fence_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.18, aoYRange: [0, L.fenceH]
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.fenceH]
    });
    const matStripe = makeMat('mat_fence_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.06, aoYRange: [0, L.fenceH]
    });
    const matEnergy = makeMat('mat_fence_energy', 'emissive_core', {
        color: energyHex, roughness: 0.12, metalness: 0.05,
        emissive: energyHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.42,
        nightEmissive: energyHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: nightMode ? 0.24 : 0.16, depthWrite: false, side: THREE.FrontSide
    });

    registerMaterialEffect(matEnergy, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const eHex = rHex(applied.accentColor, p.energy);
        if (matByName.mat_fence_curb) matByName.mat_fence_curb.color.set(p.curb);
        if (matByName.mat_fence_hull) matByName.mat_fence_hull.color.set(p.hull);
        if (matByName.mat_fence_frame) matByName.mat_fence_frame.color.set(p.frame);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_stripe) matByName.mat_fence_stripe.color.set(p.stripe);
        if (matByName.mat_fence_glass) {
            matByName.mat_fence_glass.color.set(p.glass);
            matByName.mat_fence_glass.opacity = applied.nightMode ? 0.24 : 0.16;
        }
        if (matByName.mat_fence_energy) {
            matByName.mat_fence_energy.color.set(eHex);
            setDayEmissive(matByName.mat_fence_energy, eHex, 0.42);
            setNightEmissive(matByName.mat_fence_energy, eHex, 1.55);
        }
    });

    const curbBase = markNamedPart(makeMesh('fence_curb_base', makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }), matCurb));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCrown = makeMesh('fence_curb_crown', makeRoundedBox(1.992, 0.052, L.curbD - 0.06, 0.010, 1, smooth), matFrame);
    curbCrown.position.set(0, L.curbH + 0.014, 0);
    animGroup.add(curbCrown);

    const rearConduit = markNamedPart(makeMesh('rear_power_conduit', makeRoundedBox(L.wallW, 0.054, 0.054, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matMetal));
    rearConduit.position.set(0, L.curbH + 0.11, -L.curbD * 0.5 + 0.042);
    animGroup.add(rearConduit);

    const pylonColH = L.fenceH - 0.30;
    const pylonColGeo = makeRoundedBox(L.pylonW, pylonColH, L.pylonD, 0.016, 2, smooth);
    const pylonShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.248, 0.14, 0.30, 0.014, 2, smooth));
    const pylonRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, pylonColH - 0.14, L.pylonD + 0.032, 0.010, 1, smooth));
    const pylonCollarGeo = makeRoundedBox(0.244, 0.088, L.pylonD + 0.028, 0.010, 1, smooth);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.252, 0.096, 0.28, 0.016, 2, smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.034, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;

        const shoe = markNamedPart(makeMesh(`pylon_shoe_${tag}`, pylonShoeGeo, matFrame));
        shoe.position.set(px, L.curbH + 0.05, 0);
        animGroup.add(shoe);

        const col = markNamedPart(makeMesh(`pylon_column_${tag}`, pylonColGeo, matHull));
        col.position.set(px, 0.26 + pylonColH * 0.5, 0);
        animGroup.add(col);

        const rib = makeMesh(`pylon_rib_${tag}`, pylonRibGeo, matFrame);
        rib.position.set(px, 0.26 + pylonColH * 0.5, 0);
        animGroup.add(rib);

        const collar = makeMesh(`pylon_collar_${tag}`, pylonCollarGeo, matStripe);
        collar.position.set(px, 0.80, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`pylon_cap_${tag}`, pylonCapGeo, matFrame));
        cap.position.set(px, L.fenceH - 0.048, 0);
        animGroup.add(cap);

        for (const [bi, bz] of [[1, 0.115], [2, -0.115]]) {
            const bolt = makeMesh(`pylon_bolt_${tag}_${bi}`, boltGeo, matMetal);
            bolt.position.set(px - sgn * 0.06, L.curbH + 0.125, bz);
            animGroup.add(bolt);
        }

        makeStrutBetween(`rear_brace_${tag}`, [sgn * 0.78, 0.88, -0.09], [sgn * 0.78, L.curbH - 0.02, -L.curbD * 0.5 + 0.035], [0.022, 0.026], matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup });
    }
    pylonColGeo.dispose();
    pylonShoeGeo.dispose();
    pylonRibGeo.dispose();
    pylonCollarGeo.dispose();
    pylonCapGeo.dispose();
    boltGeo.dispose();

    const skirtPanel = markNamedPart(makeMesh('fence_skirt_panel', makeRecessedPanel(L.innerSpanW, L.skirtH, L.skirtD, 0.058, 0.032, 0.010, { face: '+z' }), matHull));
    skirtPanel.position.set(0, L.curbH + L.skirtH * 0.5 - 0.01, 0);
    animGroup.add(skirtPanel);

    const skirtCap = markNamedPart(makeMesh('fence_skirt_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW - 0.02, 0.056, L.skirtD + 0.032, 0.010, 1, smooth)), matFrame));
    skirtCap.position.set(0, L.curbH + L.skirtH + 0.008, 0);
    animGroup.add(skirtCap);

    const frontPlaque = markNamedPart(makeMesh('fence_hazard_plaque', makeRoundedBox(0.64, 0.24, 0.024, 0.006, 1, smooth), matFrame));
    frontPlaque.position.set(0, L.curbH + L.skirtH * 0.5 - 0.01, L.skirtD * 0.5 - 0.016);
    animGroup.add(frontPlaque);

    const frontDecalMat = makeCanvasDecal('decal_perimeter_warning', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B632';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, 0);
            ctx.lineTo(sx - 6, 36);
            ctx.lineTo(sx - 24, 36);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2B632';
        ctx.fillRect(14, h - 18, w - 28, 8);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIMETER SEC-04', w * 0.5, h * 0.54, w - 36);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('HIGH VOLTAGE FIELD', w * 0.5, h * 0.78, w - 40);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08, transparent: false });
    mountSurfaceDecal('decal_front_hazard', frontPlaque, frontDecalMat, [0.58, 0.20], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rearJunction = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.42, 0.34, 0.11, 0.012, 2, smooth), matFrame));
    rearJunction.position.set(0.22, L.curbH + 0.30, -L.skirtD * 0.5 - 0.042);
    animGroup.add(rearJunction);

    const rearLed = makeMesh('rear_junction_led', makeRoundedBox(0.068, 0.022, 0.016, 0.004, 1, 2.2), matEnergy, false);
    rearLed.position.set(0.34, L.curbH + 0.41, -L.skirtD * 0.5 - 0.098);
    animGroup.add(rearLed);

    const rearDecalMat = makeCanvasDecal('decal_rear_service', (ctx, w, h) => {
        ctx.fillStyle = '#2A313C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA8B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE3EC';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BUS 480V', 28, h * 0.36, w - 56);
        ctx.fillStyle = '#F2B632';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOCKOUT REQ', 28, h * 0.68, w - 56);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.10, transparent: false });
    mountSurfaceDecal('decal_rear_panel', rearJunction, rearDecalMat, [0.32, 0.22], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const topRail = markNamedPart(makeMesh('fence_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW, 0.082, 0.14, 0.012, 2, smooth)), matHull));
    topRail.position.set(0, L.fenceH - 0.092, 0);
    animGroup.add(topRail);

    const beamYMin = L.curbH + L.skirtH + 0.15;
    const beamYMax = L.fenceH - 0.24;
    const emitterGeo = makeLatheProfile([[0, 0], [L.rEmitter, 0], [L.rEmitter, 0.032], [L.rEmitter * 0.72, 0.056], [0, 0.056]], 10);
    const beamGeo = new THREE.CylinderGeometry(L.rBeam, L.rBeam, 1.50, 8);
    beamGeo.rotateZ(Math.PI * 0.5);

    for (let i = 0; i < L.beamRows; i++) {
        const t = L.beamRows > 1 ? i / (L.beamRows - 1) : 0.5;
        const by = beamYMin + t * (beamYMax - beamYMin);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const em = makeMesh(`beam_emitter_${tag}_${i + 1}`, emitterGeo, matMetal);
            em.position.set(sgn * (L.pylonX - L.pylonW * 0.5 + 0.01), by, 0);
            em.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(em);
        }

        const beam = markNamedPart(makeMesh(`plasma_beam_${i + 1}`, beamGeo, matEnergy, false));
        beam.position.set(0, by, 0);
        animGroup.add(beam);
    }
    emitterGeo.dispose();
    beamGeo.dispose();

    const fieldH = Math.max(0.24, (beamYMax - beamYMin) - 0.04);
    const fieldPane = markNamedPart(makeMesh('energy_field_curtain', new THREE.BoxGeometry(1.48, fieldH, 0.012), matGlass, false));
    fieldPane.position.set(0, (beamYMin + beamYMax) * 0.5, 0);
    animGroup.add(fieldPane);

    if (topTrimStyle === 'angled_deflector') {
        const armGeo = makeRoundedBox(0.088, 0.28, 0.092, 0.012, 1, smooth);
        const tipGeo = makeRoundedBox(0.096, 0.044, 0.044, 0.008, 1, 2.2);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = markNamedPart(makeMesh(`deflector_arm_${tag}`, armGeo, matFrame));
            arm.position.set(sgn * L.pylonX, L.fenceH + 0.08, 0.065);
            arm.rotation.x = 0.48;
            animGroup.add(arm);

            const tip = makeMesh(`deflector_tip_${tag}`, tipGeo, matEnergy, false);
            tip.position.set(sgn * L.pylonX, L.fenceH + 0.21, 0.145);
            animGroup.add(tip);
        }
        armGeo.dispose();
        tipGeo.dispose();

        const baffle = markNamedPart(makeMesh('deflector_baffle_hood', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.056, 0.16, 0.012, 2, smooth)), matStripe));
        baffle.position.set(0, L.fenceH + 0.14, 0.098);
        baffle.rotation.x = 0.48;
        animGroup.add(baffle);

        const wireGeo = new THREE.CylinderGeometry(0.010, 0.010, 1.74, 6);
        wireGeo.rotateZ(Math.PI * 0.5);
        const wire = makeMesh('deflector_tension_wire', wireGeo, matMetal);
        wire.position.set(0, L.fenceH + 0.21, 0.145);
        animGroup.add(wire);
        wireGeo.dispose();
    } else if (topTrimStyle === 'beacon_array') {
        const domeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.045], [L.rBeacon * 0.82, 0.095], [L.rBeacon * 0.44, 0.13], [0, 0.142]], 12);
        const baseGeo = makeRoundedBox(0.16, 0.046, 0.16, 0.010, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bBase = makeMesh(`beacon_base_${tag}`, baseGeo, matMetal);
            bBase.position.set(sgn * L.pylonX, L.fenceH + 0.012, 0);
            animGroup.add(bBase);

            const dome = markNamedPart(makeMesh(`beacon_dome_${tag}`, domeGeo, matEnergy, false));
            dome.position.set(sgn * L.pylonX, L.fenceH + 0.032, 0);
            animGroup.add(dome);
        }
        domeGeo.dispose();
        baseGeo.dispose();

        const commMast = markNamedPart(makeMesh('top_comm_mast', new THREE.CylinderGeometry(0.016, 0.022, 0.34, 8), matMetal));
        commMast.position.set(-0.34, L.fenceH + 0.11, 0);
        animGroup.add(commMast);

        const commPod = makeMesh('top_comm_pod', makeRoundedBox(0.14, 0.072, 0.088, 0.012, 2, smooth), matHull);
        commPod.position.set(-0.34, L.fenceH + 0.25, 0.02);
        animGroup.add(commPod);
    } else {
        const plateGeo = makeRoundedBox(0.21, 0.034, 0.22, 0.008, 1, smooth);
        const stripGeo = makeRoundedBox(0.56, 0.024, 0.072, 0.006, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plate = makeMesh(`flat_cap_plate_${tag}`, plateGeo, matMetal);
            plate.position.set(sgn * L.pylonX, L.fenceH + 0.010, 0);
            animGroup.add(plate);

            const strip = makeMesh(`top_sensor_strip_${tag}`, stripGeo, matStripe);
            strip.position.set(sgn * 0.36, L.fenceH - 0.044, 0);
            animGroup.add(strip);
        }
        plateGeo.dispose();
        stripGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.fenceH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}