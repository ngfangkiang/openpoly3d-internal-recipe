// Asset: camp_picnic_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan timber picnic table with A-frame trestles, optional sun umbrella, and camp lantern/basket props.
// Ergonomic seating (0.45 m benches, 0.75 m tabletop) with day/night decoupled emissive lantern glow.

export const meta = {
    id: 'camp_picnic_table',
    name: 'Campground Picnic Table',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'camp_lantern', 'outdoor_dining'],
    sceneTags: ['picnic_table', 'camping', 'outdoor', 'wood', 'lantern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_classic', options: ['cedar_classic', 'pine_park', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.20, step: 0.15 },
        hasSunUmbrella: { type: 'boolean', group: 'structure', default: false },
        hasCampProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Camp Table',
            values: { colorway: 'cedar_classic', accentColor: '', tableLength: 1.80, hasSunUmbrella: false, hasCampProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Park Bench Table',
            values: { colorway: 'pine_park', accentColor: '', tableLength: 1.45, hasSunUmbrella: false, hasCampProps: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Shaded Feast Table',
            values: { colorway: 'cedar_classic', accentColor: '', tableLength: 2.20, hasSunUmbrella: true, hasCampProps: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Campfire Night Lantern',
            values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', tableLength: 1.80, hasSunUmbrella: true, hasCampProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pine Canopy Picnic Table',
            values: { colorway: 'pine_park', accentColor: '#3B8C5A', tableLength: 1.60, hasSunUmbrella: true, hasCampProps: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['camp_canvas_tent', 'camp_stone_firepit', 'camp_cooler_box', 'trail_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_classic', 'pine_park', 'weathered_oak'], 'cedar_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.45, 2.20, 1.80);
    const hasSunUmbrella = options.hasSunUmbrella !== undefined ? Boolean(options.hasSunUmbrella) : false;
    const hasCampProps = options.hasCampProps !== undefined ? Boolean(options.hasCampProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasSunUmbrella, hasCampProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_classic: {
            plank: '#9C6B3F', frame: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
            cloth: '#C93B4B', clothAlt: '#FFF6E5', wicker: '#C49A62', enamel: '#2F6FD6', glow: '#FF9E2C'
        },
        pine_park: {
            plank: '#C59A63', frame: '#8A5D36', iron: '#363D46', brass: '#CFA049',
            cloth: '#3B8C5A', clothAlt: '#F7EFE0', wicker: '#B98C52', enamel: '#C93B4B', glow: '#FFB84D'
        },
        weathered_oak: {
            plank: '#827160', frame: '#56493E', iron: '#323840', brass: '#C89B4B',
            cloth: '#2F6FD6', clothAlt: '#EFE8DC', wicker: '#9C8263', enamel: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableL: tableLength * S,
        tableH: 0.75 * S,
        tableD: 0.80 * S,
        plankThick: 0.044 * S,
        plankGap: 0.012 * S,
        seatH: 0.45 * S,
        seatD: 0.28 * S,
        seatCenterZ: 0.63 * S,
        frameX: (tableLength * 0.5 - 0.24) * S,
        footPadH: 0.036 * S,
        cleatH: 0.072 * S,
        cleatW: 0.068 * S,
        crossBeamH: 0.076 * S,
        crossBeamW: 0.064 * S,
        legTopZ: 0.26 * S,
        legBotZ: 0.56 * S,
        rLeg: 0.036 * S,
        rPole: 0.024 * S,
        umbrellaY: 2.22 * S,
        umbrellaR: 1.02 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matPlank = makeMat('mat_picnic_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_picnic_frame', 'wood_natural', {
        color: pal.frame, roughness: 0.78, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_picnic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_picnic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_picnic_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothAlt = makeMat('mat_picnic_cloth_alt', 'secondary_trim', {
        color: pal.clothAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWicker = makeMat('mat_picnic_wicker', 'wood_natural', {
        color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matEnamel = makeMat('mat_picnic_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.22, metalness: 0.14
    });
    const matCoffee = makeMat('mat_picnic_coffee', 'organic_skin', {
        color: '#3B2314', roughness: 0.18, metalness: 0.04
    });
    const matGlass = makeMat('mat_picnic_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_picnic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_picnic_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A281A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F5DFB0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.fillText('SITE 04', w * 0.5, h * 0.38, w * 0.80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.19)}px sans-serif`;
        ctx.fillText('PINE RIDGE CAMP', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.32, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_picnic_plank) matByName.mat_picnic_plank.color.set(p.plank);
        if (matByName.mat_picnic_frame) matByName.mat_picnic_frame.color.set(p.frame);
        if (matByName.mat_picnic_iron) matByName.mat_picnic_iron.color.set(p.iron);
        if (matByName.mat_picnic_brass) matByName.mat_picnic_brass.color.set(p.brass);
        if (matByName.mat_picnic_cloth) matByName.mat_picnic_cloth.color.set(p.cloth);
        if (matByName.mat_picnic_cloth_alt) matByName.mat_picnic_cloth_alt.color.set(p.clothAlt);
        if (matByName.mat_picnic_wicker) matByName.mat_picnic_wicker.color.set(p.wicker);
        if (matByName.mat_picnic_enamel) matByName.mat_picnic_enamel.color.set(p.enamel);
        if (matByName.mat_picnic_glow) {
            matByName.mat_picnic_glow.color.set(g);
            setDayEmissive(matByName.mat_picnic_glow, g, 0.30);
            setNightEmissive(matByName.mat_picnic_glow, g, 1.85);
        }
    });

    const tableTopGroup = [];
    const benchFGroup = [];
    const benchBGroup = [];
    const umbrellaGroup = [];

    // ---- 1. Tabletop Planks (5 sculpted timber planks) ----
    const topPlankCount = 5;
    const topPlankD = (L.tableD - L.plankGap * (topPlankCount - 1)) / topPlankCount;
    const topY = L.tableH - L.plankThick * 0.5;
    const boltCapGeo = makeLatheProfile([[0.014 * S, 0], [0.013 * S, 0.005 * S], [0.008 * S, 0.009 * S], [0, 0.010 * S]], lodSeg(10, 6));

    for (let i = 0; i < topPlankCount; i++) {
        const pz = -L.tableD * 0.5 + topPlankD * 0.5 + i * (topPlankD + L.plankGap);
        const plank = markNamedPart(makeMesh(
            `table_plank_${i + 1}`,
            makeRoundedBox(L.tableL, L.plankThick, topPlankD, 0.010 * S, 2, L.smooth),
            matPlank
        ));
        plank.position.set(0, topY, pz);
        plank.rotation.z = (rand() - 0.5) * 0.006;
        animGroup.add(plank);
        tableTopGroup.push(plank);

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`table_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltCapGeo, matIron, false);
            bolt.position.set(sx * L.frameX, L.tableH - 0.001 * S, pz);
            animGroup.add(bolt);
        }
    }

    // ---- 2. Bench Planks (2 planks front +Z, 2 planks back -Z) ----
    const benchPlankCount = 2;
    const benchPlankD = (L.seatD - L.plankGap) / benchPlankCount;
    const benchY = L.seatH - L.plankThick * 0.5;
    for (const sz of [1, -1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < benchPlankCount; i++) {
            const localZ = (i === 0 ? -0.5 : 0.5) * (benchPlankD + L.plankGap);
            const pz = sz * L.seatCenterZ + localZ;
            const bPlank = markNamedPart(makeMesh(
                `bench_plank_${sideTag}_${i + 1}`,
                makeRoundedBox(L.tableL - 0.04 * S, L.plankThick, benchPlankD, 0.010 * S, 2, L.smooth),
                matPlank
            ));
            bPlank.position.set(0, benchY, pz);
            bPlank.rotation.z = (rand() - 0.5) * 0.006;
            animGroup.add(bPlank);
            if (sz > 0) benchFGroup.push(bPlank); else benchBGroup.push(bPlank);

            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`bench_bolt_${sideTag}_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltCapGeo, matIron, false);
                bolt.position.set(sx * L.frameX, L.seatH - 0.001 * S, pz);
                animGroup.add(bolt);
            }
        }
    }

    // ---- 3. Twin A-Frame Timber Trestles, Cleats, Crossbeams & Diagonal Braces ----
    const cleatY = L.tableH - L.plankThick - L.cleatH * 0.5 + 0.006 * S;
    const crossY = L.seatH - L.plankThick - L.crossBeamH * 0.5 + 0.006 * S;
    const footPadGeo = makeRoundedBox(0.11 * S, L.footPadH, 0.14 * S, 0.008 * S, 2, L.smooth);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.092 * S, 0.006 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * L.frameX;

        const upperCleat = markNamedPart(makeMesh(
            `trestle_cleat_${tag}`,
            makeRoundedBox(L.cleatW, L.cleatH, L.tableD - 0.06 * S, 0.010 * S, 2, L.smooth),
            matFrame
        ));
        upperCleat.position.set(fx, cleatY, 0);
        animGroup.add(upperCleat);

        const crossBeam = markNamedPart(makeMesh(
            `trestle_crossbeam_${tag}`,
            makeRoundedBox(L.crossBeamW, L.crossBeamH, (L.seatCenterZ + L.seatD * 0.44) * 2, 0.010 * S, 2, L.smooth),
            matFrame
        ));
        crossBeam.position.set(fx, crossY, 0);
        animGroup.add(crossBeam);

        for (const sz of [1, -1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `trestle_leg_${tag}_${zTag}`,
                [fx, cleatY, sz * L.legTopZ],
                [fx, L.footPadH * 0.5, sz * L.legBotZ],
                [L.rLeg * 0.92, L.rLeg * 1.04],
                matFrame,
                { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
            );

            const footPad = markNamedPart(makeMesh(`trestle_foot_${tag}_${zTag}`, footPadGeo, matIron));
            footPad.position.set(fx, L.footPadH * 0.5, sz * L.legBotZ);
            animGroup.add(footPad);

            const legRatio = (crossY - L.footPadH * 0.5) / (cleatY - L.footPadH * 0.5);
            const crossJointZ = sz * (L.legBotZ + (L.legTopZ - L.legBotZ) * legRatio);
            const gusset = makeMesh(`trestle_gusset_${tag}_${zTag}`, gussetGeo, matIron);
            gusset.position.set(fx, crossY, crossJointZ);
            animGroup.add(gusset);
        }

        // Diagonal anti-racking brace from center spine down to trestle crossbeam
        makeStrutBetween(
            `trestle_brace_${tag}`,
            [sx * 0.08 * S, cleatY, 0],
            [fx, crossY, 0],
            0.024 * S,
            matFrame,
            { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }

    // Central underside spine tying both trestles together
    const spineLen = L.frameX * 2 + 0.02 * S;
    const centerSpine = markNamedPart(makeMesh(
        'table_center_spine',
        makeRoundedBox(spineLen, L.cleatH * 0.82, 0.072 * S, 0.008 * S, 2, L.smooth),
        matFrame
    ));
    centerSpine.position.set(0, cleatY, 0);
    animGroup.add(centerSpine);

    // Front & Back Apron Trim Rails (ensures polished front_34 & back_34 views)
    const apronW = L.frameX * 2 - 0.08 * S;
    for (const sz of [1, -1]) {
        const apron = markNamedPart(makeMesh(
            `table_apron_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(apronW, L.cleatH * 0.68, 0.032 * S, 0.006 * S, 2, L.smooth),
            matFrame
        ));
        apron.position.set(0, cleatY + 0.006 * S, sz * (L.tableD * 0.5 - 0.08 * S));
        animGroup.add(apron);

        if (sz > 0) {
            const plaqueFrame = markNamedPart(makeMesh(
                'park_site_plaque',
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
                matBrass
            ));
            plaqueFrame.position.set(0, cleatY + 0.004 * S, L.tableD * 0.5 - 0.056 * S);
            animGroup.add(plaqueFrame);
            mountSurfaceDecal('park_site_plaque_decal', plaqueFrame, plaqueDecalMat, [0.21 * S, 0.086 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    boltCapGeo.dispose();
    footPadGeo.dispose();
    gussetGeo.dispose();

    // ---- 4. Optional Sun Umbrella (`hasSunUmbrella`) ----
    if (hasSunUmbrella) {
        const baseGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.21 * S, 0.032 * S], [0.16 * S, 0.068 * S],
            [0.056 * S, 0.095 * S], [0.048 * S, 0.19 * S], [0, 0.19 * S]
        ], lodSeg(12, 8));
        const uBase = markNamedPart(makeMesh('umbrella_base', baseGeo, matIron));
        uBase.position.set(0, 0, 0);
        animGroup.add(uBase);
        umbrellaGroup.push(uBase);

        const grommetGeo = makeLatheProfile([
            [0.025 * S, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.038 * S, 0.018 * S], [0.025 * S, 0.018 * S]
        ], lodSeg(12, 8));
        const grommet = makeMesh('umbrella_grommet', grommetGeo, matBrass);
        grommet.position.set(0, L.tableH - 0.002 * S, 0);
        animGroup.add(grommet);

        const poleGeo = makeLatheProfile([
            [0, 0.04 * S], [L.rPole, 0.04 * S], [L.rPole * 0.94, L.umbrellaY + 0.10 * S], [0, L.umbrellaY + 0.10 * S]
        ], lodSeg(12, 8));
        const uPole = markNamedPart(makeMesh('umbrella_pole', poleGeo, matFrame));
        animGroup.add(uPole);
        umbrellaGroup.push(uPole);

        const hubY = L.umbrellaY - 0.24 * S;
        const runnerGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.04 * S], [0.044 * S, 0.08 * S], [0, 0.08 * S]
        ], lodSeg(10, 8));
        const runner = makeMesh('umbrella_runner', runnerGeo, matBrass);
        runner.position.set(0, hubY - 0.04 * S, 0);
        animGroup.add(runner);

        const peakY = L.umbrellaY + 0.06 * S;
        const rimY = L.umbrellaY - 0.26 * S;
        const ribCount = 8;
        const halfAngle = Math.PI / ribCount;
        const panelHalfW = L.umbrellaR * Math.sin(halfAngle) * 1.03;
        const panelSlopeLen = Math.hypot(L.umbrellaR * Math.cos(halfAngle), peakY - rimY);
        const panelPitch = Math.atan2(peakY - rimY, L.umbrellaR * Math.cos(halfAngle));

        const gorePts = [
            [-0.028 * S, 0],
            [0.028 * S, 0],
            [panelHalfW, -panelSlopeLen],
            [0, -panelSlopeLen - 0.035 * S],
            [-panelHalfW, -panelSlopeLen]
        ];
        const goreGeo = makeBeveledExtrude(gorePts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });

        for (let i = 0; i < ribCount; i++) {
            const ang = (i / ribCount) * Math.PI * 2;
            const midAng = ang + halfAngle;
            const rx = Math.sin(ang) * L.umbrellaR * 0.96;
            const rz = Math.cos(ang) * L.umbrellaR * 0.96;

            makeStrutBetween(
                `umbrella_rib_${i + 1}`,
                [0, hubY, 0],
                [rx * 0.72, rimY + 0.08 * S, rz * 0.72],
                0.009 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );

            const goreHolder = new THREE.Group();
            goreHolder.name = `umbrella_panel_holder_${i + 1}`;
            goreHolder.position.set(0, peakY, 0);
            goreHolder.rotation.y = midAng;
            const goreMesh = markNamedPart(makeMesh(
                `umbrella_panel_${i + 1}`,
                goreGeo,
                i % 2 === 0 ? matCloth : matClothAlt
            ));
            goreMesh.rotation.x = -(Math.PI * 0.5 - panelPitch);
            goreHolder.add(goreMesh);
            animGroup.add(goreHolder);
            umbrellaGroup.push(goreMesh);
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.048 * S, 0.024 * S], [0.024 * S, 0.052 * S],
            [0.034 * S, 0.085 * S], [0.018 * S, 0.125 * S], [0, 0.140 * S]
        ], lodSeg(12, 8));
        const finial = markNamedPart(makeMesh('umbrella_finial', finialGeo, matBrass));
        finial.position.set(0, peakY - 0.01 * S, 0);
        animGroup.add(finial);

        baseGeo.dispose();
        grommetGeo.dispose();
        poleGeo.dispose();
        runnerGeo.dispose();
        goreGeo.dispose();
        finialGeo.dispose();
    }

    // ---- 5. Optional Cozy Camp Props (`hasCampProps`, sum-of-radii spaced) ----
    if (hasCampProps) {
        const runnerX = -L.tableL * 0.24;
        const runnerW = 0.38 * S;
        const runnerTop = markNamedPart(makeMesh(
            'picnic_table_runner',
            makeRoundedBox(runnerW, 0.010 * S, L.tableD + 0.020 * S, 0.004 * S, 1, 2.5),
            matCloth
        ));
        runnerTop.position.set(runnerX, L.tableH + 0.005 * S, 0);
        animGroup.add(runnerTop);

        for (const sz of [1, -1]) {
            const flap = makeMesh(
                `picnic_runner_flap_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(runnerW, 0.14 * S, 0.010 * S, 0.004 * S, 1, 2.5),
                matCloth
            );
            flap.position.set(runnerX, L.tableH - 0.065 * S, sz * (L.tableD * 0.5 + 0.006 * S));
            const trim = makeMesh(
                `picnic_runner_trim_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(runnerW + 0.004 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.5),
                matClothAlt
            );
            trim.position.set(runnerX, L.tableH - 0.128 * S, sz * (L.tableD * 0.5 + 0.007 * S));
            animGroup.add(flap, trim);
        }

        // Woven Picnic Basket (resting flush on runner)
        const basketGroup = new THREE.Group();
        basketGroup.name = 'picnic_basket_group';
        basketGroup.position.set(runnerX, L.tableH + 0.009 * S, 0.04 * S);
        basketGroup.rotation.y = 0.18;
        const bW = 0.30 * S, bH = 0.18 * S, bD = 0.22 * S;
        const basketBody = markNamedPart(makeMesh(
            'picnic_basket_body',
            makeRoundedBox(bW, bH, bD, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 1.12 }),
            matWicker
        ));
        basketBody.position.set(0, bH * 0.5, 0);
        const basketNapkin = makeMesh(
            'picnic_basket_napkin',
            makeRoundedBox(bW * 1.15, 0.020 * S, bD * 1.14, 0.008 * S, 1, 2.4),
            matClothAlt
        );
        basketNapkin.position.set(0, bH - 0.004 * S, 0);
        const basketLidL = makeMesh(
            'picnic_basket_lid_l',
            makeRoundedBox(bW * 0.54, 0.022 * S, bD * 1.12, 0.008 * S, 2, 2.4),
            matWicker
        );
        basketLidL.position.set(bW * 0.28, bH + 0.012 * S, 0);
        const basketLidR = makeMesh(
            'picnic_basket_lid_r',
            makeRoundedBox(bW * 0.54, 0.022 * S, bD * 1.12, 0.008 * S, 2, 2.4),
            matWicker
        );
        basketLidR.position.set(-bW * 0.28, bH + 0.012 * S, 0);
        const handleGeo = makeTaperedTube([
            [0, bH, -bD * 0.54],
            [0, bH + 0.13 * S, -bD * 0.42],
            [0, bH + 0.17 * S, 0],
            [0, bH + 0.13 * S, bD * 0.42],
            [0, bH, bD * 0.54]
        ], 0.012 * S, 14, 8, { profile: 'round' });
        const basketHandle = makeMesh('picnic_basket_handle', handleGeo, matFrame);
        basketGroup.add(basketBody, basketNapkin, basketLidL, basketLidR, basketHandle);
        animGroup.add(basketGroup);
        handleGeo.dispose();

        // Brass Camp Lantern (placed on right side of tabletop, warm amber night glow)
        const lanX = L.tableL * 0.26;
        const lanZ = -0.10 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.078 * S, 0.024 * S], [0.070 * S, 0.068 * S],
            [0.056 * S, 0.088 * S], [0, 0.088 * S]
        ], lodSeg(14, 8));
        const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.tableH, lanZ);

        const lanGlassGeo = makeLatheProfile([
            [0.044 * S, 0.084 * S], [0.056 * S, 0.125 * S], [0.056 * S, 0.185 * S], [0.044 * S, 0.222 * S]
        ], lodSeg(14, 8));
        const lanGlass = makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.tableH, lanZ);

        const lanCoreGeo = makeLatheProfile([
            [0, 0.105 * S], [0.020 * S, 0.120 * S], [0.024 * S, 0.155 * S], [0.012 * S, 0.188 * S], [0, 0.198 * S]
        ], lodSeg(10, 6));
        const lanCore = markNamedPart(makeMesh('camp_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, L.tableH, lanZ);

        const lanHoodGeo = makeLatheProfile([
            [0, 0.216 * S], [0.076 * S, 0.218 * S], [0.064 * S, 0.244 * S],
            [0.036 * S, 0.268 * S], [0.028 * S, 0.296 * S], [0, 0.302 * S]
        ], lodSeg(14, 8));
        const lanHood = makeMesh('camp_lantern_hood', lanHoodGeo, matBrass);
        lanHood.position.set(lanX, L.tableH, lanZ);

        const lanBailGeo = makeTaperedTube([
            [-0.056 * S, 0.240 * S, 0],
            [-0.072 * S, 0.310 * S, 0],
            [0, 0.348 * S, 0],
            [0.072 * S, 0.310 * S, 0],
            [0.056 * S, 0.240 * S, 0]
        ], 0.005 * S, 12, 6, { profile: 'round' });
        const lanBail = makeMesh('camp_lantern_bail', lanBailGeo, matIron, false);
        lanBail.position.set(lanX, L.tableH, lanZ);

        animGroup.add(lanBase, lanGlass, lanCore, lanHood, lanBail);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `camp_lantern_guard_${sx > 0 ? 'l' : 'r'}`,
                [lanX + sx * 0.064 * S, L.tableH + 0.068 * S, lanZ],
                [lanX + sx * 0.064 * S, L.tableH + 0.224 * S, lanZ],
                0.005 * S,
                matBrass,
                { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
            );
        }

        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();
        lanHoodGeo.dispose();
        lanBailGeo.dispose();

        // Enamel Camp Mug (clear of umbrella pole, basket, and lantern)
        const mugX = L.tableL * 0.11;
        const mugZ = 0.20 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.045 * S, 0.010 * S], [0.046 * S, 0.092 * S],
            [0.040 * S, 0.094 * S], [0.038 * S, 0.078 * S], [0, 0.078 * S]
        ], lodSeg(12, 8));
        const mugBody = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matEnamel));
        mugBody.position.set(mugX, L.tableH, mugZ);
        const mugCoffeeGeo = makeLatheProfile([[0, 0.076 * S], [0.038 * S, 0.076 * S], [0.038 * S, 0.082 * S], [0, 0.082 * S]], 10);
        const mugCoffee = makeMesh('camp_mug_coffee', mugCoffeeGeo, matCoffee, false);
        mugCoffee.position.set(mugX, L.tableH, mugZ);
        const mugHandleGeo = makeTaperedTube([
            [0.042 * S, 0.074 * S, 0],
            [0.074 * S, 0.070 * S, 0],
            [0.076 * S, 0.044 * S, 0],
            [0.068 * S, 0.022 * S, 0],
            [0.042 * S, 0.020 * S, 0]
        ], 0.006 * S, 10, 6, { profile: 'round' });
        const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matEnamel, false);
        mugHandle.position.set(mugX, L.tableH, mugZ);
        mugHandle.rotation.y = -0.45;
        animGroup.add(mugBody, mugCoffee, mugHandle);

        mugGeo.dispose();
        mugCoffeeGeo.dispose();
        mugHandleGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.tableL * 0.25, L.tableH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.tableL * 0.24, L.seatH, L.seatCenterZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.tableL * 0.24, L.seatH, L.seatCenterZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [-L.tableL * 0.24, L.seatH, -L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [L.tableL * 0.24, L.seatH, -L.seatCenterZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(tableTopGroup, { name: 'col_picnic_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchFGroup, { name: 'col_picnic_bench_f', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchBGroup, { name: 'col_picnic_bench_b', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasSunUmbrella && umbrellaGroup.length > 0) {
        addAutoCollider(umbrellaGroup, { name: 'col_picnic_umbrella', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}