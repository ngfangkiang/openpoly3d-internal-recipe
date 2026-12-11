// Asset: reinforced_concrete_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked cast-concrete fortification wall with 3-tier dado/core/coping massing,
// recessed formwork bays, tie-rod plugs, steel reinforcement ribs, bulkhead lamp, and optional razor-wire cradle.

export const meta = {
    id: 'reinforced_concrete_wall',
    name: 'Reinforced Concrete Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_cover'],
    sceneTags: ['concrete', 'wall', 'reinforced', 'modular', 'industrial', 'bunker', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_gray', options: ['bunker_gray', 'weathered_sand', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        wallThickness: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.46, step: 0.06 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'razor_cradle', options: ['flat_coping', 'sloped_cap', 'razor_cradle'] },
        hasReinforcementRibs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortified Razor Wall',
            values: { colorway: 'bunker_gray', accentColor: '', wallHeight: 3.0, wallThickness: 0.34, topTrimStyle: 'razor_cradle', hasReinforcementRibs: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Concrete Wall',
            values: { colorway: 'bunker_gray', accentColor: '', wallHeight: 2.4, wallThickness: 0.28, topTrimStyle: 'flat_coping', hasReinforcementRibs: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Tall Perimeter Wall',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.6, wallThickness: 0.46, topTrimStyle: 'razor_cradle', hasReinforcementRibs: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Perimeter',
            values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', wallHeight: 3.2, wallThickness: 0.34, topTrimStyle: 'sloped_cap', hasReinforcementRibs: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arid Sloped Barrier',
            values: { colorway: 'weathered_sand', accentColor: '#00E5FF', wallHeight: 2.8, wallThickness: 0.40, topTrimStyle: 'sloped_cap', hasReinforcementRibs: false, nightMode: false }
        }
    },
    relatedAssets: ['concrete_corner_pillar', 'industrial_blast_door', 'security_watchtower_module', 'jersey_concrete_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_gray', 'weathered_sand', 'industrial_slate'], 'bunker_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const wallThickness = clamp(options.wallThickness, 0.28, 0.46, 0.34);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_coping', 'sloped_cap', 'razor_cradle'], 'razor_cradle');
    const hasReinforcementRibs = options.hasReinforcementRibs !== undefined ? Boolean(options.hasReinforcementRibs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallThickness, topTrimStyle, hasReinforcementRibs, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_gray: {
            concrete: '#8A9199', concreteDark: '#646B73', steel: '#3C434D',
            galv: '#9CA6B0', hazard: '#D99B26', emissive: '#FF9E2C'
        },
        weathered_sand: {
            concrete: '#B5A894', concreteDark: '#877B69', steel: '#46413C',
            galv: '#A39B8F', hazard: '#D48A28', emissive: '#00E5FF'
        },
        industrial_slate: {
            concrete: '#69727E', concreteDark: '#4B525C', steel: '#2E343D',
            galv: '#8E99A6', hazard: '#E0A124', emissive: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_gray;
    const lampHex = resolveHex(accentColor, pal.emissive);

    const dadoH = 0.44;
    const copingH = 0.18;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: wallThickness,
        dadoH,
        dadoD: wallThickness + 0.08,
        copingH,
        copingD: wallThickness + 0.06,
        coreH: wallHeight - dadoH - copingH,
        bayW: 0.72,
        bayH: (wallHeight - dadoH - copingH) * 0.68,
        bayD: 0.050,
        bayRecess: 0.024,
        ribX: 0.85,
        ribW: 0.11,
        lampX: -0.60,
        lampY: wallHeight - copingH - 0.30,
        conduitY: wallHeight * 0.48
    });

    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_wall_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.86, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wall_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matGalv = makeMat('mat_wall_galv', 'secondary_trim', {
        color: pal.galv, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84
    });
    const matHazard = makeMat('mat_wall_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matEmissive = makeMat('mat_wall_emissive', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_wall_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(34, 38, 44, 0.84)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#E2A629';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);

        ctx.save();
        ctx.beginPath();
        ctx.rect(20, 24, w - 40, 34);
        ctx.clip();
        ctx.fillStyle = '#E2A629';
        ctx.fillRect(20, 24, w - 40, 34);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 24);
            ctx.lineTo(sx + 18, 24);
            ctx.lineTo(sx + 4, 58);
            ctx.lineTo(sx - 14, 58);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // R.C.', w * 0.5, h * 0.58, w - 64);

        ctx.fillStyle = '#E2A629';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CLASS-IV REINFORCED', w * 0.5, h * 0.82, w - 64);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_gray;
        const eHex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_concrete_dark) matByName.mat_wall_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_wall_steel) matByName.mat_wall_steel.color.set(p.steel);
        if (matByName.mat_wall_galv) matByName.mat_wall_galv.color.set(p.galv);
        if (matByName.mat_wall_hazard) matByName.mat_wall_hazard.color.set(p.hazard);
        if (matByName.mat_wall_emissive) {
            matByName.mat_wall_emissive.color.set(eHex);
            setDayEmissive(matByName.mat_wall_emissive, eHex, 0.30);
            setNightEmissive(matByName.mat_wall_emissive, eHex, 1.60);
        }
    });

    // 1. Primary 3-Tier Concrete Massing (Exact 2.000m flush X mating faces, zero Y overlap)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcreteDark
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreMesh = markNamedPart(makeMesh(
        'wall_concrete_core',
        makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matConcrete
    ));
    coreMesh.position.set(0, L.dadoH + L.coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const copingMesh = markNamedPart(makeMesh(
        'wall_top_coping',
        makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcreteDark
    ));
    copingMesh.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingMesh);

    // 2. Weather-Shedding Dado Drip Ledges (inset from x = ±1.0m)
    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.048, 0.044, 0.008, 1, 2.5));
    for (const [sgn, tag] of [[1, 'front'], [-1, 'back']]) {
        const ledge = makeMesh(`dado_ledge_${tag}`, ledgeGeo, matConcreteDark);
        ledge.position.set(0, L.dadoH + 0.024, sgn * (L.wallD * 0.5 + 0.020));
        animGroup.add(ledge);
    }
    ledgeGeo.dispose();

    // 3. Recessed Cast-Concrete Formwork Bays (Front +Z and Back -Z)
    const bayCenterY = L.dadoH + L.coreH * 0.48;
    const bayOffsetZ = L.wallD * 0.5 + L.bayD * 0.5 - 0.006;
    const bayGeoF = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.056, L.bayRecess, 0.008, { upAxis: '+z' });
    const bayGeoB = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.056, L.bayRecess, 0.008, { upAxis: '-z' });

    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const bx = sgn * 0.44;
        const bayF = markNamedPart(makeMesh(`formwork_bay_front_${tag}`, bayGeoF, matConcrete));
        bayF.position.set(bx, bayCenterY, bayOffsetZ);
        animGroup.add(bayF);

        const bayB = makeMesh(`formwork_bay_back_${tag}`, bayGeoB, matConcrete);
        bayB.position.set(bx, bayCenterY, -bayOffsetZ);
        animGroup.add(bayB);
    }
    bayGeoF.dispose();
    bayGeoB.dispose();

    // 4. Cast-In Formwork Tie-Rod Plugs (4 front, 4 back)
    const tiePlugGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.020, 8);
    tiePlugGeo.rotateX(Math.PI * 0.5);
    const tieCoords = [
        [-0.64, bayCenterY + L.bayH * 0.28], [-0.24, bayCenterY + L.bayH * 0.28],
        [0.24, bayCenterY - L.bayH * 0.28], [0.64, bayCenterY - L.bayH * 0.28]
    ];
    const tieZ = bayOffsetZ + L.bayD * 0.5 - L.bayRecess + 0.006;
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty] = tieCoords[i];
        const plugF = makeMesh(`tie_plug_f_${i + 1}`, tiePlugGeo, matSteel);
        plugF.position.set(tx, ty, tieZ);
        const plugB = makeMesh(`tie_plug_b_${i + 1}`, tiePlugGeo, matSteel);
        plugB.position.set(-tx, ty, -tieZ);
        animGroup.add(plugF, plugB);
    }
    tiePlugGeo.dispose();

    // 5. Base Drainage Weep Grates on Front Dado Plinth
    const weepFrameGeo = makeRecessedPanel(0.22, 0.14, 0.036, 0.024, 0.020, 0.006, { upAxis: '+z' });
    const weepBarGeo = makeRoundedBox(0.16, 0.016, 0.016, 0.004, 1, 2.4);
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const wx = sgn * 0.54;
        const wFrame = makeMesh(`weep_port_${tag}`, weepFrameGeo, matSteel);
        wFrame.position.set(wx, 0.18, L.dadoD * 0.5 + 0.010);
        const wBar = makeMesh(`weep_grate_bar_${tag}`, weepBarGeo, matGalv);
        wBar.position.set(wx, 0.18, L.dadoD * 0.5 + 0.020);
        animGroup.add(wFrame, wBar);
    }
    weepFrameGeo.dispose();
    weepBarGeo.dispose();

    // 6. Top-Down Crane Lifting Lugs (inset cleanly from ±1.0m)
    const lugPlateGeo = makeRoundedBox(0.14, 0.022, 0.14, 0.006, 1, 2.5);
    const lugRingGeo = new THREE.TorusGeometry(0.038, 0.010, 6, 12);
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const lx = sgn * 0.54;
        const plate = makeMesh(`lifting_lug_plate_${tag}`, lugPlateGeo, matSteel);
        plate.position.set(lx, L.wallH + 0.004, 0);
        const ring = makeMesh(`lifting_lug_ring_${tag}`, lugRingGeo, matGalv);
        ring.position.set(lx, L.wallH + 0.042, 0);
        animGroup.add(plate, ring);
    }
    lugPlateGeo.dispose();
    lugRingGeo.dispose();

    // 7. Rear-Face Galvanized Utility Conduit & Saddle Clamps (Back-3/4 Storytelling)
    const conduitZ = -(L.wallD * 0.5 + 0.052);
    const conduitGeo = makeTaperedTube([[-0.96, L.conduitY, conduitZ], [0.96, L.conduitY, conduitZ]], 0.022, 12, 8);
    const conduitPipe = markNamedPart(makeMesh('rear_conduit_pipe', conduitGeo, matGalv));
    animGroup.add(conduitPipe);
    conduitGeo.dispose();

    const clampGeo = makeRoundedBox(0.056, 0.078, 0.058, 0.008, 1, 2.5);
    for (const [ci, cx] of [[1, -0.58], [2, 0.0], [3, 0.58]]) {
        const cMesh = makeMesh(`rear_conduit_clamp_${ci}`, clampGeo, matSteel);
        cMesh.position.set(cx, L.conduitY, -(L.wallD * 0.5 + 0.026));
        animGroup.add(cMesh);
    }
    clampGeo.dispose();

    // 8. Asymmetric Front Bulkhead Security Lamp (Upper-Left Focal Accent + Night Emissive)
    const lampZ = L.wallD * 0.5 + 0.044;
    const lampHousing = markNamedPart(makeMesh(
        'bulkhead_lamp_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.13, 0.095, 0.016, 2, 2.5)),
        matSteel
    ));
    lampHousing.position.set(L.lampX, L.lampY, lampZ);
    animGroup.add(lampHousing);

    const lampLens = markNamedPart(makeMesh(
        'bulkhead_lamp_lens',
        makeRoundedBox(0.18, 0.076, 0.042, 0.012, 2, 2.4),
        matEmissive,
        false
    ));
    lampLens.position.set(L.lampX, L.lampY, lampZ + 0.042);
    animGroup.add(lampLens);

    const cageBarGeo = makeRoundedBox(0.20, 0.012, 0.014, 0.003, 1, 2.4);
    for (const [gi, gy] of [[1, -0.022], [2, 0.022]]) {
        const gBar = makeMesh(`bulkhead_cage_${gi}`, cageBarGeo, matGalv);
        gBar.position.set(L.lampX, L.lampY + gy, lampZ + 0.068);
        animGroup.add(gBar);
    }
    cageBarGeo.dispose();

    // 9. Industrial Hazard Sector Stencil Decal (Mounted on Front Dado / Lower Wall)
    mountSurfaceDecal('decal_hazard_stencil', coreMesh, matStencil, [0.56, 0.28], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0.44, L.coreH * 0.34]
    });

    // 10. Structural Knob: Steel Reinforcement Ribs, Gusset Knees & Splice Plates
    if (hasReinforcementRibs) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, L.coreH + 0.02, L.wallD + 0.09, 0.010, 1, 2.6));
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, 0.0], [0.16, 0.0], [0.0, 0.24]],
            0.056, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        const spliceGeo = makeRoundedBox(0.14, 0.16, 0.022, 0.006, 1, 2.5);

        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const rx = sgn * L.ribX;
            const rib = markNamedPart(makeMesh(`reinforcement_rib_${tag}`, ribGeo, matSteel));
            rib.position.set(rx, L.dadoH + L.coreH * 0.5, 0);
            animGroup.add(rib);

            const gussetF = makeMesh(`rib_gusset_f_${tag}`, gussetGeo, matSteel);
            gussetF.position.set(rx, L.dadoH - 0.01, L.wallD * 0.5 + 0.02);
            animGroup.add(gussetF);

            const gussetB = makeMesh(`rib_gusset_b_${tag}`, gussetGeo, matSteel);
            gussetB.rotation.y = Math.PI;
            gussetB.position.set(rx, L.dadoH - 0.01, -(L.wallD * 0.5 + 0.02));
            animGroup.add(gussetB);

            const spliceF = makeMesh(`rib_splice_f_${tag}`, spliceGeo, matHazard);
            spliceF.position.set(rx, L.dadoH + L.coreH * 0.5, (L.wallD + 0.09) * 0.5 + 0.008);
            const spliceB = makeMesh(`rib_splice_b_${tag}`, spliceGeo, matGalv);
            spliceB.position.set(rx, L.dadoH + L.coreH * 0.5, -((L.wallD + 0.09) * 0.5 + 0.008));
            animGroup.add(spliceF, spliceB);
        }

        const centerBrace = markNamedPart(makeMesh(
            'center_steel_brace',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, L.coreH - 0.06, L.wallD + 0.05, 0.008, 1, 2.5)),
            matSteel
        ));
        centerBrace.position.set(0, L.dadoH + L.coreH * 0.5, 0);
        animGroup.add(centerBrace);

        ribGeo.dispose();
        gussetGeo.dispose();
        spliceGeo.dispose();
    }

    // 11. Structural Knob: Top Trim Silhouette ('flat_coping' | 'sloped_cap' | 'razor_cradle')
    if (topTrimStyle === 'flat_coping') {
        const capBlockGeo = makeRoundedBox(0.84, 0.046, L.copingD - 0.04, 0.010, 1, 2.5);
        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const cap = makeMesh(`coping_cap_block_${tag}`, capBlockGeo, matConcrete);
            cap.position.set(sgn * 0.52, L.wallH + 0.018, 0);
            animGroup.add(cap);
        }
        const seamPlate = makeMesh('coping_seam_plate', makeRoundedBox(0.14, 0.028, L.copingD + 0.01, 0.006, 1, 2.5), matSteel);
        seamPlate.position.set(0, L.wallH + 0.010, 0);
        animGroup.add(seamPlate);
        capBlockGeo.dispose();
    } else if (topTrimStyle === 'sloped_cap') {
        const halfD = L.copingD * 0.48;
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-halfD, 0.0], [halfD, 0.0], [halfD * 0.52, 0.16], [-halfD * 0.52, 0.16]],
            L.wallW - 0.012, 0.010, { axis: 'x', cornerRadius: 0.010 }
        ));
        const crestCap = markNamedPart(makeMesh('sloped_crest_cap', crestGeo, matConcrete));
        crestCap.position.set(0, L.wallH - 0.008, 0);
        animGroup.add(crestCap);
        crestGeo.dispose();

        const crestClampGeo = makeRoundedBox(0.12, 0.175, L.copingD * 0.86, 0.008, 1, 2.5);
        for (const [ci, cx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const cClamp = makeMesh(`crest_clamp_${ci}`, crestClampGeo, matSteel);
            cClamp.position.set(cx, L.wallH + 0.080, 0);
            animGroup.add(cClamp);
        }
        crestClampGeo.dispose();
    } else if (topTrimStyle === 'razor_cradle') {
        const outBaseGeo = makeRoundedBox(0.14, 0.028, 0.18, 0.006, 1, 2.5);
        const yBase = L.wallH;
        const yFork = L.wallH + 0.16;
        const yTip = L.wallH + 0.42;
        const zTip = 0.24;

        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const ox = sgn * 0.66;
            const oBase = makeMesh(`outrigger_base_${tag}`, outBaseGeo, matSteel);
            oBase.position.set(ox, yBase + 0.010, 0);
            animGroup.add(oBase);

            makeStrutBetween(`outrigger_stem_${tag}`, [ox, yBase, 0], [ox, yFork, 0], 0.022, matSteel, { embed: 0.014, parent: animGroup });
            makeStrutBetween(`outrigger_arm_f_${tag}`, [ox, yFork, 0], [ox, yTip, zTip], 0.018, matSteel, { embed: 0.014, parent: animGroup });
            makeStrutBetween(`outrigger_arm_b_${tag}`, [ox, yFork, 0], [ox, yTip, -zTip], 0.018, matSteel, { embed: 0.014, parent: animGroup });
        }
        outBaseGeo.dispose();

        const strandPositions = [
            [yTip - 0.02, zTip - 0.01],
            [yTip - 0.02, -(zTip - 0.01)],
            [yFork + 0.14, 0.0]
        ];
        for (let si = 0; si < strandPositions.length; si++) {
            const [sy, sz] = strandPositions[si];
            const wireGeo = makeTaperedTube([[-0.96, sy, sz], [0.96, sy, sz]], 0.007, 10, 6);
            animGroup.add(makeMesh(`wire_strand_${si + 1}`, wireGeo, matGalv));
            wireGeo.dispose();
        }

        const coilPts = [];
        const coilTurns = 5;
        const coilSamples = 36;
        const rCoil = 0.145;
        const coilCenterY = yFork + 0.16;
        for (let i = 0; i <= coilSamples; i++) {
            const t = i / coilSamples;
            const ang = t * Math.PI * 2 * coilTurns;
            coilPts.push([-0.92 + t * 1.84, coilCenterY + Math.sin(ang) * rCoil, Math.cos(ang) * rCoil]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.009, 44, 6);
        const coilMesh = markNamedPart(makeMesh('razor_wire_coil', coilGeo, matGalv));
        animGroup.add(coilMesh);
        coilGeo.dispose();
    }

    // 12. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + L.coreH * 0.55, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}