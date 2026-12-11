// Asset: rusty_asylum_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated institutional iron asylum bed with hinged backrest, sliding under-bed tray,
// manual crank, optional safety rails/restraints, clamped IV stand, and bedside call lamp.

export const meta = {
    id: 'rusty_asylum_bed',
    name: 'Rusty Asylum Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bed', 'openable_drawer', 'articulated_backrest', 'surface_placement'],
    sceneTags: ['asylum', 'hospital', 'bed', 'rusty', 'iron', 'furniture', 'ward', 'horror_prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_iron', options: ['rust_iron', 'asylum_sage', 'charred_ward'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.18, step: 0.08 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        hasIvStand: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rusted Ward Bed', values: { colorway: 'rust_iron', widthSpan: 0.98, hasSideRails: true, hasIvStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Isolation Cot', values: { colorway: 'asylum_sage', widthSpan: 0.86, hasSideRails: false, hasIvStand: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Elevated Heavy Ward Bed', values: { colorway: 'rust_iron', widthSpan: 1.18, hasSideRails: true, hasIvStand: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Call Alert', values: { colorway: 'charred_ward', widthSpan: 0.98, hasSideRails: true, hasIvStand: false, openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sage Clinic Open Rail', values: { colorway: 'asylum_sage', widthSpan: 1.06, hasSideRails: false, hasIvStand: true, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusty_medical_cart', 'asylum_steel_locker', 'vintage_iv_stand', 'asylum_restraint_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_iron', 'asylum_sage', 'charred_ward'], 'rust_iron');
    const widthSpan = clamp(options.widthSpan, 0.86, 1.18, 0.98);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const hasIvStand = options.hasIvStand !== undefined ? Boolean(options.hasIvStand) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasSideRails, hasIvStand, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_iron: { iron: '#5B4B44', rust: '#7C4026', steel: '#9AA3AC', mattress: '#CFC7B4', blanket: '#6D7366', leather: '#4B3221', rubber: '#2B2D30', fluid: '#A8B874', glow: '#FF9E2C' },
        asylum_sage: { iron: '#6F8278', rust: '#824A2E', steel: '#A6B0B8', mattress: '#D8D4C5', blanket: '#596973', leather: '#523826', rubber: '#2F3336', fluid: '#9AC4A6', glow: '#FFBE4F' },
        charred_ward: { iron: '#3C3A3D', rust: '#6B341E', steel: '#8B949E', mattress: '#B5AEA0', blanket: '#4C5054', leather: '#3B271B', rubber: '#232528', fluid: '#8AA472', glow: '#FF7033' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_iron;

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedL: 2.04 * S,
        deckY: 0.36 * S,
        headH: 1.16 * S,
        footH: 0.84 * S,
        legX: widthSpan * 0.5 * S - 0.036 * S,
        legZ: 1.02 * S - 0.036 * S,
        rWheel: 0.046 * S,
        rPost: 0.024 * S,
        rPicket: 0.011 * S,
        rFinial: 0.036 * S,
        frameH: 0.056 * S,
        frameThick: 0.032 * S,
        mattressW: widthSpan * S - 0.09 * S,
        mattressH: 0.15 * S,
        mattressTopY: 0.51 * S,
        hingeZ: -0.04 * S,
        upperMatL: 0.84 * S,
        lowerMatL: 1.00 * S,
        trayW: widthSpan * 0.56 * S,
        trayH: 0.11 * S,
        trayD: 0.54 * S,
        trayStroke: 0.34 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matIron = makeMat('mat_bed_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.74,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRust = makeMat('mat_bed_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.78, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'metal', weathering: 'worn'
    });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMattress = makeMat('mat_bed_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBlanket = makeMat('mat_bed_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bed_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather'
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_iv_glass', 'glass_clear', {
        color: '#DCEEF2', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matFluid = makeMat('mat_iv_fluid', 'emissive_core', {
        color: pal.fluid, roughness: 0.18, metalness: 0.04,
        emissive: pal.fluid, emissiveIntensity: nightMode ? 0.45 : 0.05,
        dayEmissive: pal.fluid, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.fluid, nightEmissiveIntensity: 0.45
    });
    const matGlow = makeMat('mat_call_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const matChartDecal = makeCanvasDecal('decal_patient_chart', (ctx, w, h) => {
        ctx.fillStyle = '#E5DEC9';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C9BDA2';
        ctx.fillRect(0, 0, w, 34);
        ctx.strokeStyle = '#6B5E4C';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2C2824';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('WARD 04-B  #17', 20, 26, w - 40);
        ctx.fillStyle = '#8C2D2D';
        ctx.strokeStyle = '#8C2D2D';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 48, w - 40, 34);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OBSERVATION ONLY', 30, 72, w - 60);
        ctx.strokeStyle = '#4A463F';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
            const yy = 104 + i * 22;
            ctx.beginPath();
            ctx.moveTo(20, yy);
            ctx.lineTo(w - 24 - (i % 3) * 18, yy);
            ctx.stroke();
        }
        ctx.strokeStyle = '#9E4B32';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(22, 232);
        ctx.lineTo(68, 232);
        ctx.lineTo(84, 206);
        ctx.lineTo(100, 246);
        ctx.lineTo(118, 224);
        ctx.lineTo(164, 232);
        ctx.lineTo(182, 212);
        ctx.lineTo(200, 238);
        ctx.lineTo(234, 232);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, transparent: false });

    const matPlateDecal = makeCanvasDecal('decal_asylum_plate', (ctx, w, h) => {
        ctx.fillStyle = '#4D3B32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9E7454';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D6C6B2';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('STATE ASYLUM', 26, 48, w - 52);
        ctx.font = 'bold 19px monospace';
        ctx.fillStyle = '#C99A72';
        ctx.fillText('UNIT B-17 // 1954', 28, 88, w - 56);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_iron;
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.iron);
        if (matByName.mat_bed_rust) matByName.mat_bed_rust.color.set(p.rust);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.steel);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_blanket) matByName.mat_bed_blanket.color.set(p.blanket);
        if (matByName.mat_bed_leather) matByName.mat_bed_leather.color.set(p.leather);
        if (matByName.mat_iv_fluid) {
            matByName.mat_iv_fluid.color.set(p.fluid);
            setDayEmissive(matByName.mat_iv_fluid, p.fluid, 0.05);
            setNightEmissive(matByName.mat_iv_fluid, p.fluid, 0.45);
        }
        if (matByName.mat_call_glow) {
            matByName.mat_call_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_call_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_call_glow, p.glow, 1.65);
        }
    });

    // 1. Four Corner Cast-Iron Legs, Swivel Casters & Turned Finials
    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.011 * S],
        [L.rWheel, 0.011 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.020 * S],
        [0.015 * S, 0.026 * S], [0.015 * S, 0.072 * S], [0.026 * S, 0.078 * S], [0, 0.078 * S]
    ], 10);
    const postHeadGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.12, 0], [L.rPost, 0.025 * S],
        [L.rPost, L.headH - 0.175 * S], [L.rPost * 1.18, L.headH - 0.16 * S], [0, L.headH - 0.16 * S]
    ], 12);
    const postFootGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.12, 0], [L.rPost, 0.025 * S],
        [L.rPost, L.footH - 0.175 * S], [L.rPost * 1.18, L.footH - 0.16 * S], [0, L.footH - 0.16 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.1, 0], [L.rPost * 0.78, 0.016 * S],
        [L.rFinial, 0.044 * S], [L.rFinial * 0.96, 0.068 * S],
        [L.rFinial * 0.45, 0.092 * S], [0, 0.098 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.38, 0], [L.rPost * 1.42, 0.014 * S],
        [L.rPost * 1.38, 0.028 * S], [0, 0.028 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const isHead = sz < 0;
            const tag = `${sx > 0 ? 'l' : 'r'}_${isHead ? 'head' : 'foot'}`;
            const px = sx * L.legX;
            const pz = sz * L.legZ;
            const wheel = makeMesh(`bed_caster_wheel_${tag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(px, L.rWheel, pz);

            const fork = makeMesh(`bed_caster_fork_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.042 * S, 0.008 * S, 2, L.smooth)), matRust);
            fork.position.set(px, L.rWheel + 0.036 * S, pz);

            const stem = makeMesh(`bed_caster_stem_${tag}`, stemGeo, matRust);
            stem.position.set(px, L.rWheel + 0.048 * S, pz);

            const post = markNamedPart(makeMesh(`bed_post_${tag}`, isHead ? postHeadGeo : postFootGeo, matIron));
            post.position.set(px, 0.145 * S, pz);

            const finial = makeMesh(`bed_finial_${tag}`, finialGeo, matRust);
            finial.position.set(px, (isHead ? L.headH : L.footH) - 0.022 * S, pz);

            const collarLow = makeMesh(`bed_collar_low_${tag}`, collarGeo, matRust);
            collarLow.position.set(px, L.deckY - 0.014 * S, pz);

            const collarMid = makeMesh(`bed_collar_mid_${tag}`, collarGeo, matRust);
            collarMid.position.set(px, L.deckY + 0.14 * S, pz);

            animGroup.add(wheel, fork, stem, post, finial, collarLow, collarMid);
        }
    }
    wheelGeo.dispose(); stemGeo.dispose(); postHeadGeo.dispose(); postFootGeo.dispose(); finialGeo.dispose(); collarGeo.dispose();

    // 2. Perimeter Steel Frame, Corner Gussets & Spring Deck
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(`bed_side_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameH, L.bedL - 0.05 * S, 0.008 * S, 2, L.smooth)), matIron));
        sideRail.position.set(sgn * L.legX, L.deckY, 0);
        animGroup.add(sideRail);

        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`bed_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.064 * S, 0.010 * S, 2, L.smooth)), matRust);
            gusset.position.set(sgn * L.legX, L.deckY, sz * L.legZ);
            animGroup.add(gusset);
        }
    }

    for (const sz of [-1, 1]) {
        const endBeam = markNamedPart(makeMesh(`bed_end_beam_${sz > 0 ? 'foot' : 'head'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.frameH, L.frameThick, 0.008 * S, 2, L.smooth)), matIron));
        endBeam.position.set(0, L.deckY, sz * L.legZ);
        animGroup.add(endBeam);
    }

    const slatZList = [-0.66 * S, -0.22 * S, 0.22 * S, 0.66 * S];
    for (let i = 0; i < slatZList.length; i++) {
        const slat = makeMesh(`bed_deck_slat_${i + 1}`, makeRoundedBox(L.bedW - 0.08 * S, 0.018 * S, 0.056 * S, 0.004 * S, 1, 2.5), matRust);
        slat.position.set(0, L.deckY - 0.006 * S, slatZList[i]);
        animGroup.add(slat);
    }
    for (const sgn of [-1, 1]) {
        const springBand = makeMesh(`bed_spring_band_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.012 * S, L.bedL - 0.14 * S, 0.003 * S, 1, 2.5), matSteel);
        springBand.position.set(sgn * L.bedW * 0.22, L.deckY + 0.006 * S, 0);
        animGroup.add(springBand);
    }
    makeStrutBetween('bed_under_brace_l', [L.legX, L.deckY - 0.02 * S, -L.legZ], [L.legX, 0.21 * S, -L.legZ + 0.26 * S], 0.011 * S, matRust, { parent: animGroup });
    makeStrutBetween('bed_under_brace_r', [-L.legX, L.deckY - 0.02 * S, -L.legZ], [-L.legX, 0.21 * S, -L.legZ + 0.26 * S], 0.011 * S, matRust, { parent: animGroup });

    // 3. Headboard (-Z) & Footboard (+Z) Arched Ironwork + Rear Asset Plate + Bedside Call Lamp
    const buildEndIronwork = (isHead) => {
        const zEnd = isHead ? -L.legZ : L.legZ;
        const topY = isHead ? L.headH - 0.04 * S : L.footH - 0.04 * S;
        const archRise = isHead ? 0.11 * S : 0.065 * S;
        const lowBarY = L.deckY + 0.155 * S;
        const prefix = isHead ? 'headboard' : 'footboard';

        const archPts = [
            [-L.legX, topY - 0.03 * S, zEnd],
            [-L.legX * 0.65, topY + archRise * 0.65, zEnd],
            [0, topY + archRise, zEnd],
            [L.legX * 0.65, topY + archRise * 0.65, zEnd],
            [L.legX, topY - 0.03 * S, zEnd]
        ];
        const archMesh = markNamedPart(makeMesh(`bed_${prefix}_arch`, makeTaperedTube(archPts, 0.020 * S, 18, 10), matIron));
        const lowBar = makeMesh(`bed_${prefix}_low_bar`, makeRoundedBox(L.bedW - 0.06 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, L.smooth), matIron);
        lowBar.position.set(0, lowBarY, zEnd);
        animGroup.add(archMesh, lowBar);

        const picketCount = 5;
        for (let i = 0; i < picketCount; i++) {
            const frac = (i + 1) / (picketCount + 1);
            const px = -L.legX + frac * (L.legX * 2);
            const tNorm = Math.abs(px) / L.legX;
            const localTopY = topY + archRise * (1 - tNorm * tNorm * 0.88);
            const pLen = localTopY - lowBarY + 0.015 * S;
            const pGeo = makeLatheProfile([
                [0, 0], [L.rPicket * 1.25, 0], [L.rPicket, 0.018 * S],
                [L.rPicket, pLen - 0.018 * S], [L.rPicket * 1.25, pLen], [0, pLen]
            ], 8);
            const picket = makeMesh(`bed_${prefix}_picket_${i + 1}`, pGeo, i % 2 === 0 ? matIron : matRust);
            picket.position.set(px, lowBarY - 0.005 * S, zEnd);
            animGroup.add(picket);
            pGeo.dispose();
        }
    };
    buildEndIronwork(true);
    buildEndIronwork(false);

    // Headboard Center Plaque (Front + Rear Asset Plate for Back-3/4 Polish)
    const plaqueY = L.headH - 0.24 * S;
    const headPlaqueBody = markNamedPart(makeMesh('bed_head_plaque_body', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.030 * S, 0.008 * S, 2, L.smooth)), matRust));
    headPlaqueBody.position.set(0, plaqueY, -L.legZ);
    const rearPlate = makeMesh('bed_rear_asset_plate', makeRoundedBox(0.28 * S, 0.125 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    rearPlate.position.set(0, plaqueY, -L.legZ - 0.020 * S);
    animGroup.add(headPlaqueBody, rearPlate);
    mountSurfaceDecal('decal_asylum_plate_mesh', rearPlate, matPlateDecal, [0.26 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric Bedside Nurse-Call Lamp & Rear Conduit on Headboard Left Post (+X)
    const lampX = L.legX + 0.016 * S;
    const lampY = L.headH - 0.19 * S;
    const lampBox = markNamedPart(makeMesh('bed_call_lamp_box', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.010 * S, 2, L.smooth)), matRust));
    lampBox.position.set(lampX, lampY, -L.legZ - 0.018 * S);
    const lampLens = makeMesh('bed_call_lamp_lens', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    lampLens.position.set(lampX, lampY + 0.012 * S, -L.legZ + 0.018 * S);
    const lampHood = makeMesh('bed_call_lamp_hood', makeRoundedBox(0.072 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4), matIron);
    lampHood.position.set(lampX, lampY + 0.042 * S, -L.legZ + 0.006 * S);
    animGroup.add(lampBox, lampLens, lampHood);
    makeStrutBetween('bed_call_conduit', [lampX, lampY - 0.04 * S, -L.legZ - 0.036 * S], [lampX, L.deckY, -L.legZ - 0.036 * S], 0.008 * S, matSteel, { parent: animGroup });

    // Footboard Hanging Patient Chart Clipboard (+Z Face)
    const clipX = L.bedW * 0.16;
    const clipY = L.footH - 0.18 * S;
    const clipBoard = markNamedPart(makeMesh('bed_patient_clipboard', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.27 * S, 0.018 * S, 0.006 * S, 2, L.smooth)), matRust));
    clipBoard.position.set(clipX, clipY, L.legZ + 0.028 * S);
    clipBoard.rotation.z = -0.045;
    const clipClasp = makeMesh('bed_clipboard_clasp', makeRoundedBox(0.085 * S, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.5), matSteel);
    clipClasp.position.set(clipX, clipY + 0.125 * S, L.legZ + 0.036 * S);
    clipClasp.rotation.z = -0.045;
    animGroup.add(clipBoard, clipClasp);
    mountSurfaceDecal('decal_patient_chart_mesh', clipBoard, matChartDecal, [0.18 * S, 0.23 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Articulated Backrest Frame + Split Mattress + Pillow + Folded Blanket
    const lowerMat = markNamedPart(makeMesh('bed_mattress_lower', makeRoundedBox(L.mattressW, L.mattressH, L.lowerMatL, 0.052 * S, 3, 2.25), matMattress));
    lowerMat.position.set(0, L.deckY + L.mattressH * 0.5 + 0.004 * S, L.hingeZ + L.lowerMatL * 0.5 + 0.015 * S);
    animGroup.add(lowerMat);

    const blanket = markNamedPart(makeMesh('bed_folded_blanket', makeRoundedBox(L.mattressW + 0.024 * S, 0.052 * S, 0.42 * S, 0.022 * S, 2, 2.2), matBlanket));
    blanket.position.set(0.012 * S, L.mattressTopY + 0.018 * S, L.legZ - 0.28 * S);
    blanket.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(blanket);

    const maxTiltRad = 38 * Math.PI / 180;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY + 0.012 * S, L.hingeZ], {
        role: 'backrest_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 42] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [openAmount * maxTiltRad, 0, 0] });

    const tiltFrameL = makeMesh('bed_backrest_rail_l', makeRoundedBox(0.022 * S, 0.024 * S, L.upperMatL - 0.04 * S, 0.006 * S, 1, 2.5), matRust);
    tiltFrameL.position.set(L.mattressW * 0.44, 0.004 * S, -L.upperMatL * 0.5);
    const tiltFrameR = makeMesh('bed_backrest_rail_r', makeRoundedBox(0.022 * S, 0.024 * S, L.upperMatL - 0.04 * S, 0.006 * S, 1, 2.5), matRust);
    tiltFrameR.position.set(-L.mattressW * 0.44, 0.004 * S, -L.upperMatL * 0.5);
    const tiltCross = makeMesh('bed_backrest_cross', makeRoundedBox(L.mattressW * 0.90, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matRust);
    tiltCross.position.set(0, 0.004 * S, -L.upperMatL + 0.05 * S);

    const upperMat = markNamedPart(makeMesh('bed_mattress_upper', makeRoundedBox(L.mattressW, L.mattressH, L.upperMatL, 0.052 * S, 3, 2.25), matMattress));
    upperMat.position.set(0, L.mattressH * 0.5 + 0.002 * S, -L.upperMatL * 0.5);

    const pillow = markNamedPart(makeMesh('bed_asylum_pillow', makeRoundedBox(L.mattressW * 0.64, 0.095 * S, 0.30 * S, 0.042 * S, 3, 2.15), matMattress));
    pillow.position.set(-0.025 * S, L.mattressH + 0.036 * S, -L.upperMatL + 0.21 * S);
    pillow.rotation.set(0.06, 0.075, -0.025);
    backrestOff.add(tiltFrameL, tiltFrameR, tiltCross, upperMat, pillow);

    // 5. Footboard Elevation Crank (Articulated with openAmount)
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-L.bedW * 0.22, L.deckY, L.legZ + 0.024 * S], {
        role: 'hand_crank', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
    }));
    const crankOff = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [0, 0, openAmount * Math.PI * 2.5] });
    const crankHub = makeMesh('bed_crank_hub', makeRoundedBox(0.038 * S, 0.038 * S, 0.056 * S, 0.008 * S, 1, 2.5), matRust);
    crankHub.position.set(0, 0, 0.018 * S);
    const crankArm = makeMesh('bed_crank_arm', makeRoundedBox(0.020 * S, 0.125 * S, 0.018 * S, 0.006 * S, 1, 2.5), matSteel);
    crankArm.position.set(0, -0.052 * S, 0.048 * S);
    const crankGrip = makeMesh('bed_crank_grip', makeRoundedBox(0.024 * S, 0.024 * S, 0.088 * S, 0.010 * S, 2, 2.4), matRubber);
    crankGrip.position.set(0, -0.105 * S, 0.088 * S);
    crankOff.add(crankHub, crankArm, crankGrip);

    // 6. Sliding Under-Bed Utility / Restraint Tray (prismatic_slide)
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.deckY - 0.088 * S, L.legZ - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh('bed_under_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }), matRust));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFront = makeMesh('bed_under_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.016 * S, L.trayH + 0.010 * S, 0.020 * S, 0.006 * S, 2, L.smooth)), matIron);
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh('bed_under_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matSteel);
    trayPull.position.set(0, 0, 0.024 * S);
    const trayRoll = makeMesh('bed_tray_bandage_roll', makeRoundedBox(0.14 * S, 0.048 * S, 0.085 * S, 0.020 * S, 2, 2.2), matMattress);
    trayRoll.position.set(-0.08 * S, -0.012 * S, -L.trayD * 0.45);
    trayRoll.rotation.y = 0.22;
    trayOff.add(trayBox, trayFront, trayPull, trayRoll);

    // 7. Structure Toggle A: Iron Safety Side Rails & Leather Restraint Straps
    if (hasSideRails) {
        const railLen = 0.96 * S;
        const railTopY = L.deckY + 0.34 * S;
        const railCenterZ = -0.10 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.legX + 0.022 * S);
            const topBar = markNamedPart(makeMesh(`bed_safety_rail_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, railLen, 0.008 * S, 2, L.smooth), matIron));
            topBar.position.set(rx, railTopY, railCenterZ);
            const midBar = makeMesh(`bed_safety_rail_mid_${tag}`, makeRoundedBox(0.018 * S, 0.018 * S, railLen - 0.04 * S, 0.006 * S, 1, 2.5), matRust);
            midBar.position.set(rx, railTopY - 0.15 * S, railCenterZ);
            animGroup.add(topBar, midBar);

            for (let i = 0; i < 3; i++) {
                const bz = railCenterZ - railLen * 0.42 + i * (railLen * 0.42);
                makeStrutBetween(`bed_rail_post_${tag}_${i + 1}`, [rx, L.deckY, bz], [rx, railTopY, bz], 0.010 * S, matRust, { parent: animGroup });
                const clampBlock = makeMesh(`bed_rail_clamp_${tag}_${i + 1}`, makeRoundedBox(0.044 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.5), matSteel);
                clampBlock.position.set(sgn * (L.legX + 0.008 * S), L.deckY, bz);
                animGroup.add(clampBlock);
            }
        }

        // Leather Restraint Straps & Steel Buckles Across Lower Mattress
        const strapZList = [0.18 * S, 0.56 * S];
        for (let i = 0; i < strapZList.length; i++) {
            const sz = strapZList[i];
            const strapPts = [
                [-L.legX - 0.004 * S, L.deckY + 0.02 * S, sz],
                [-L.mattressW * 0.51, L.mattressTopY + 0.006 * S, sz],
                [0, L.mattressTopY + 0.014 * S, sz],
                [L.mattressW * 0.51, L.mattressTopY + 0.006 * S, sz],
                [L.legX + 0.004 * S, L.deckY + 0.02 * S, sz]
            ];
            const strap = markNamedPart(makeMesh(`bed_restraint_strap_${i + 1}`, makeTaperedTube(strapPts, 0.016 * S, 16, 6, { profile: 'strap', aspect: 0.35 }), matLeather));
            const buckle = makeMesh(`bed_restraint_buckle_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.046 * S, 0.005 * S, 1, 2.5)), matSteel);
            buckle.position.set((i === 0 ? 1 : -1) * 0.14 * S, L.mattressTopY + 0.016 * S, sz);
            animGroup.add(strap, buckle);
        }
    }

    // 8. Structure Toggle B: Clamped Asymmetric Rusty IV Drip Stand (Upper-Right Corner)
    if (hasIvStand) {
        const ivX = -L.legX - 0.048 * S;
        const ivZ = -L.legZ + 0.04 * S;
        const ivTopY = 1.72 * S;
        const ivClamp = markNamedPart(makeMesh('bed_iv_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.054 * S, 0.058 * S, 0.008 * S, 2, L.smooth)), matRust));
        ivClamp.position.set(-L.legX - 0.024 * S, L.deckY + 0.24 * S, ivZ);
        animGroup.add(ivClamp);

        makeStrutBetween('bed_iv_pole_low', [ivX, L.deckY + 0.06 * S, ivZ], [ivX, 1.15 * S, ivZ], 0.012 * S, matRust, { parent: animGroup });
        makeStrutBetween('bed_iv_pole_up', [ivX, 1.12 * S, ivZ], [ivX, ivTopY, ivZ], 0.008 * S, matSteel, { parent: animGroup });

        const ivCollar = makeMesh('bed_iv_collar', makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5), matRust);
        ivCollar.position.set(ivX, 1.14 * S, ivZ);
        animGroup.add(ivCollar);

        const hookPts = [
            [ivX - 0.11 * S, ivTopY - 0.04 * S, ivZ],
            [ivX - 0.07 * S, ivTopY + 0.02 * S, ivZ],
            [ivX, ivTopY, ivZ],
            [ivX + 0.07 * S, ivTopY + 0.02 * S, ivZ],
            [ivX + 0.11 * S, ivTopY - 0.04 * S, ivZ]
        ];
        const ivHook = makeMesh('bed_iv_hook', makeTaperedTube(hookPts, 0.006 * S, 14, 6), matSteel);
        animGroup.add(ivHook);

        const bottleX = ivX + 0.105 * S;
        const bottleTopY = ivTopY - 0.045 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S],
            [0.038 * S, 0.045 * S], [0.038 * S, 0.155 * S], [0.026 * S, 0.172 * S], [0, 0.172 * S]
        ], 12);
        const fluidGeo = makeLatheProfile([
            [0, 0.032 * S], [0.031 * S, 0.048 * S], [0.031 * S, 0.118 * S], [0, 0.118 * S]
        ], 10);
        const ivBottle = markNamedPart(makeMesh('bed_iv_bottle', bottleGeo, matGlass, false));
        ivBottle.position.set(bottleX, bottleTopY - 0.185 * S, ivZ);
        const ivFluid = makeMesh('bed_iv_fluid', fluidGeo, matFluid, false);
        ivFluid.position.set(bottleX, bottleTopY - 0.185 * S, ivZ);
        const ivLoop = makeMesh('bed_iv_loop', makeRoundedBox(0.012 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
        ivLoop.position.set(bottleX, bottleTopY - 0.010 * S, ivZ);
        animGroup.add(ivBottle, ivFluid, ivLoop);
        bottleGeo.dispose(); fluidGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.15 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', backrestOff, [0, L.mattressH + 0.018 * S, -L.upperMatL * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('interior_socket', trayOff, [0, -0.015 * S, -L.trayD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_asylum_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}