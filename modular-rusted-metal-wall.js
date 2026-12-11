// Asset: modular_rusted_metal_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked industrial rusted steel wall with 3-tier dado/corrugated-shaft/cornice massing,
// recessed louver bay, back X-bracing, riveted salvage patch, conduit lamp, and 3 top trim silhouettes.

export const meta = {
    id: 'modular_rusted_metal_wall',
    name: 'Modular Rusted Metal Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'industrial_cover'],
    sceneTags: ['modular', 'wall', 'metal', 'rusted', 'industrial', 'corrugated', 'scrap', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxide_iron', options: ['oxide_iron', 'salvage_teal', 'bunker_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        panelRibs: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beam_cap', options: ['beam_cap', 'barbed_rack', 'vent_hood'] },
        hasConduitAndPatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oxide Industrial Wall', values: { colorway: 'oxide_iron', accentColor: '', wallHeight: 3.0, panelRibs: 6, topTrimStyle: 'beam_cap', hasConduitAndPatch: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'oxide_iron', accentColor: '', wallHeight: 2.6, panelRibs: 4, topTrimStyle: 'beam_cap', hasConduitAndPatch: false, nightMode: false } },
        grand_max: { label: 'Tall Barbed Bunker', values: { colorway: 'bunker_olive', accentColor: '', wallHeight: 3.4, panelRibs: 8, topTrimStyle: 'barbed_rack', hasConduitAndPatch: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Exhaust', values: { colorway: 'oxide_iron', accentColor: '#FF9E2C', wallHeight: 3.0, panelRibs: 6, topTrimStyle: 'vent_hood', hasConduitAndPatch: true, nightMode: true } },
        alt_silhouette: { label: 'Salvage Teal Perimeter', values: { colorway: 'salvage_teal', accentColor: '#00E5FF', wallHeight: 3.2, panelRibs: 6, topTrimStyle: 'barbed_rack', hasConduitAndPatch: false, nightMode: false } }
    },
    relatedAssets: ['modular_rusted_metal_door', 'modular_rusted_metal_corner', 'modular_industrial_catwalk', 'industrial_rust_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxide_iron', 'salvage_teal', 'bunker_olive'], 'oxide_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const panelRibs = clampInt(options.panelRibs, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['beam_cap', 'barbed_rack', 'vent_hood'], 'beam_cap');
    const hasConduitAndPatch = options.hasConduitAndPatch !== undefined ? Boolean(options.hasConduitAndPatch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, panelRibs, topTrimStyle, hasConduitAndPatch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxide_iron: { plate: '#7A4B38', rust: '#9A4E2C', frame: '#4B525C', darkIron: '#2F343B', hazard: '#D99B26', lamp: '#FF9E2C' },
        salvage_teal: { plate: '#4C6B6E', rust: '#8F4D32', frame: '#454E56', darkIron: '#2C3238', hazard: '#E0A42B', lamp: '#00E5FF' },
        bunker_olive: { plate: '#5A614A', rust: '#88472A', frame: '#464A42', darkIron: '#2D302C', hazard: '#D69A24', lamp: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxide_iron;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.38,
        dadoD: 0.36,
        corniceH: 0.22,
        corniceD: 0.38,
        coreH: wallHeight - 0.38 - 0.22,
        coreCenterY: 0.38 + (wallHeight - 0.38 - 0.22) * 0.5,
        beamX: 0.88,
        beamW: 0.12,
        beamD: 0.34,
        ribSpanW: 1.46,
        ribThick: 0.036,
        ventW: 0.78,
        ventH: 0.56,
        ventD: 0.072,
        ventY: wallHeight - 0.22 - 0.44,
        rPipe: 0.022,
        rRivet: 0.015,
        rLamp: 0.048,
        rWire: 0.008,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlate = makeMat('mat_rust_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.86, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matRustPatch = makeMat('mat_rust_patch', 'secondary_trim', {
        color: pal.rust, roughness: 0.90, metalness: 0.10, hdrMetalness: 0.24,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#CFE8F3', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A2D32';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = Math.round(w * 0.09);
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - h * 0.45, h);
            ctx.lineTo(sx - h * 0.45, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#25292E';
        ctx.fillRect(Math.round(w * 0.24), Math.round(h * 0.14), Math.round(w * 0.52), Math.round(h * 0.72));
        ctx.strokeStyle = '#D9C39E';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.05));
        ctx.strokeRect(Math.round(w * 0.26), Math.round(h * 0.18), Math.round(w * 0.48), Math.round(h * 0.64));
        ctx.fillStyle = '#EFE3C8';
        ctx.font = `bold ${Math.round(h * 0.46)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.53, w * 0.42);
        ctx.fillStyle = 'rgba(138, 66, 36, 0.36)';
        for (let i = 0; i < 24; i++) {
            const rx = ((i * 73) % 100) * 0.01 * w;
            const ry = ((i * 41) % 100) * 0.01 * h;
            ctx.beginPath();
            ctx.arc(rx, ry, 4 + (i % 7) * 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.78, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxide_iron;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_rust_plate) matByName.mat_rust_plate.color.set(p.plate);
        if (matByName.mat_rust_patch) matByName.mat_rust_patch.color.set(p.rust);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_core, lHex, 0.28);
            setNightEmissive(matByName.mat_lamp_core, lHex, 1.55);
        }
    });

    // 1. Primary 3-tier structural core (exact 2.000m flat X mating faces, zero vertical overlap)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreMesh = markNamedPart(makeMesh(
        'wall_core_sheet',
        makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlate
    ));
    coreMesh.position.set(0, L.coreCenterY, 0);
    animGroup.add(coreMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Mount hazard stencil decal on unobstructed front face of dado plinth
    mountSurfaceDecal('wall_hazard_stencil', dadoMesh, matHazardDecal, [0.92, 0.23], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Twin inboard vertical I-beam uprights + gussets (strictly |x| <= 0.94m)
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.14, 0], [0, 0.16]], 0.026, 0.004, { axis: 'z', cornerRadius: 0.006 }
    ));
    const boltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(
            `wall_ibeam_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.coreH, L.beamD, 0.010, 1, L.smooth)),
            matFrame
        ));
        beam.position.set(sgn * L.beamX, L.coreCenterY, 0);
        animGroup.add(beam);

        const flangeGroove = makeMesh(
            `wall_ibeam_web_${tag}`,
            makeRoundedBox(L.beamW * 0.42, L.coreH - 0.08, L.beamD + 0.018, 0.006, 1, 2.5),
            matDarkIron
        );
        flangeGroove.position.set(sgn * L.beamX, L.coreCenterY, 0);
        animGroup.add(flangeGroove);

        for (const zSgn of [-1, 1]) {
            const gusset = makeMesh(`wall_gusset_${tag}_${zSgn > 0 ? 'f' : 'b'}`, gussetGeo, matRustPatch);
            gusset.position.set(sgn * (L.beamX - L.beamW * 0.5), L.dadoH, zSgn * (L.wallD * 0.5 + 0.014));
            if (sgn > 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);
        }

        for (let bi = 0; bi < 3; bi++) {
            const by = L.dadoH + 0.24 + bi * ((L.coreH - 0.48) * 0.5);
            for (const zSgn of [-1, 1]) {
                const bolt = makeMesh(`ibeam_bolt_${tag}_${bi}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matDarkIron);
                bolt.position.set(sgn * L.beamX, by, zSgn * (L.beamD * 0.5 + 0.006));
                animGroup.add(bolt);
            }
        }
    }
    gussetGeo.dispose();

    // 3. Front corrugated metal ribs (driven by panelRibs structure knob)
    const ribW = (L.ribSpanW / panelRibs) * 0.56;
    const ribH = L.coreH - 0.12;
    for (let i = 0; i < panelRibs; i++) {
        const u = panelRibs > 1 ? i / (panelRibs - 1) : 0.5;
        const rx = -L.ribSpanW * 0.5 + ribW * 0.5 + u * (L.ribSpanW - ribW);
        const relief = ((i % 2 === 0 ? 1 : -1) * 0.003) + (rand() - 0.5) * 0.002;
        const ribMat = i % 3 === 1 ? matRustPatch : matPlate;
        const rib = makeMesh(
            `corrugated_rib_${i + 1}`,
            makeRoundedBox(ribW, ribH, L.ribThick, 0.008, 1, 2.3),
            ribMat
        );
        rib.position.set(rx, L.coreCenterY, L.wallD * 0.5 + 0.008 + relief);
        animGroup.add(rib);
    }

    // 4. Front horizontal mid-girt belt + recessed louver vent bay
    const midGirtY = L.dadoH + L.coreH * 0.48;
    const midGirt = markNamedPart(makeMesh(
        'wall_mid_girt_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ribSpanW + 0.18, 0.095, 0.052, 0.008, 1, L.smooth)),
        matFrame
    ));
    midGirt.position.set(0, midGirtY, L.wallD * 0.5 + 0.022);
    animGroup.add(midGirt);

    const ventBay = markNamedPart(makeMesh(
        'wall_vent_bay',
        makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.055, 0.044, 0.008),
        matFrame
    ));
    ventBay.position.set(0, L.ventY, L.wallD * 0.5 + L.ventD * 0.5 - 0.004);
    animGroup.add(ventBay);

    const slatGeo = makeRoundedBox(L.ventW - 0.13, 0.032, 0.028, 0.004, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const sy = L.ventY - L.ventH * 0.30 + si * (L.ventH * 0.20);
        const slat = makeMesh(`vent_louver_${si + 1}`, slatGeo, matDarkIron);
        slat.position.set(0, sy, L.wallD * 0.5 + L.ventD * 0.5 + 0.012);
        slat.rotation.x = 0.36;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 5. Back (-Z) engineered structural girts + offset X-bracing struts (4-view polish)
    const backGirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribSpanW + 0.20, 0.085, 0.048, 0.008, 1, L.smooth));
    for (const [gi, gy] of [[1, L.dadoH + L.coreH * 0.26], [2, L.dadoH + L.coreH * 0.74]]) {
        const bg = makeMesh(`wall_back_girt_${gi}`, backGirtGeo, matFrame);
        bg.position.set(0, gy, -L.wallD * 0.5 - 0.018);
        animGroup.add(bg);
    }
    backGirtGeo.dispose();

    const braceY0 = L.dadoH + 0.16;
    const braceY1 = L.wallH - L.corniceH - 0.16;
    const braceX = L.beamX - 0.08;
    const braceA = markNamedPart(makeStrutBetween(
        'wall_back_xbrace_a', [-braceX, braceY0, -L.wallD * 0.5 - 0.022], [braceX, braceY1, -L.wallD * 0.5 - 0.022],
        0.022, matDarkIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
    ));
    const braceB = markNamedPart(makeStrutBetween(
        'wall_back_xbrace_b', [braceX, braceY0, -L.wallD * 0.5 - 0.044], [-braceX, braceY1, -L.wallD * 0.5 - 0.044],
        0.022, matDarkIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
    ));
    braceA.name = 'wall_back_xbrace_a';
    braceB.name = 'wall_back_xbrace_b';

    const backPlate = makeMesh(
        'wall_back_center_plate',
        makeRoundedBox(0.32, 0.32, 0.024, 0.008, 1, 2.4),
        matRustPatch
    );
    backPlate.position.set(0, L.coreCenterY, -L.wallD * 0.5 - 0.056);
    animGroup.add(backPlate);

    // 6. Optional welded salvage patch, twin steel conduit pipes, junction box & bulkhead lamp
    if (hasConduitAndPatch) {
        const patchW = 0.54;
        const patchH = 0.44;
        const patchX = -0.34;
        const patchY = L.dadoH + 0.44;
        const patchZ = L.wallD * 0.5 + 0.032;
        const patch = markNamedPart(makeMesh(
            'salvage_weld_patch',
            bakeConvexEdgeHighlight(makeRoundedBox(patchW, patchH, 0.020, 0.006, 1, 2.4)),
            matRustPatch
        ));
        patch.position.set(patchX, patchY, patchZ);
        patch.rotation.z = -0.045;
        animGroup.add(patch);

        for (const [ri, rxOff, ryOff] of [[1, -0.21, 0.16], [2, 0.21, 0.16], [3, -0.21, -0.16], [4, 0.21, -0.16]]) {
            const rv = makeMesh(`patch_rivet_${ri}`, boltGeo, matFrame);
            rv.position.set(patchX + rxOff, patchY + ryOff, patchZ + 0.012);
            animGroup.add(rv);
        }

        const conduitX = 0.64;
        const conduitZ = L.wallD * 0.5 + 0.052;
        const pipePts = [
            [conduitX, L.dadoH + 0.02, conduitZ],
            [conduitX, midGirtY + 0.35, conduitZ],
            [conduitX, L.wallH - L.corniceH - 0.12, conduitZ],
            [conduitX, L.wallH - L.corniceH - 0.12, L.wallD * 0.5 - 0.01]
        ];
        const conduitPipe = markNamedPart(makeMesh(
            'wall_conduit_pipe',
            makeTaperedTube(pipePts, L.rPipe, 14, 8, { capEnds: true }),
            matDarkIron
        ));
        animGroup.add(conduitPipe);

        const clampGeo = makeRoundedBox(0.088, 0.036, 0.058, 0.006, 1, 2.5);
        for (const [ci, cy] of [[1, L.dadoH + 0.38], [2, midGirtY + 0.42]]) {
            const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matFrame);
            cl.position.set(conduitX, cy, L.wallD * 0.5 + 0.032);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.20, 0.095, 0.010, 1, L.smooth)),
            matFrame
        ));
        jBox.position.set(conduitX, L.dadoH + 0.92, L.wallD * 0.5 + 0.044);
        animGroup.add(jBox);

        // Bulkhead warning lamp with protective cage
        const lampX = 0.64;
        const lampY = L.ventY + 0.04;
        const lampBase = markNamedPart(makeMesh(
            'bulkhead_lamp_housing',
            makeRoundedBox(0.14, 0.18, 0.065, 0.012, 1, L.smooth),
            matDarkIron
        ));
        lampBase.position.set(lampX, lampY, L.wallD * 0.5 + 0.028);
        animGroup.add(lampBase);

        const bulbCore = markNamedPart(makeMesh(
            'bulkhead_lamp_core',
            new THREE.SphereGeometry(L.rLamp * 0.66, 10, 8),
            matLampCore,
            false
        ));
        bulbCore.position.set(lampX, lampY, L.wallD * 0.5 + 0.064);
        animGroup.add(bulbCore);

        const bulbGlass = makeMesh(
            'bulkhead_lamp_glass',
            new THREE.SphereGeometry(L.rLamp, 12, 8),
            matGlass,
            false
        );
        bulbGlass.position.set(lampX, lampY, L.wallD * 0.5 + 0.064);
        animGroup.add(bulbGlass);

        const guardRingGeo = new THREE.TorusGeometry(L.rLamp + 0.012, 0.008, 6, 12);
        const guardRing = makeMesh('bulkhead_lamp_guard', guardRingGeo, matDarkIron);
        guardRing.position.set(lampX, lampY, L.wallD * 0.5 + 0.068);
        animGroup.add(guardRing);
        guardRingGeo.dispose();
    }
    boltGeo.dispose();

    // 7. Top Trim Silhouette Variants (all strictly within |x| <= 0.98m)
    if (topTrimStyle === 'beam_cap') {
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.07, 0], [0.07, 0], [0.045, 0.11], [-0.045, 0.11]], 0.036, 0.006, { axis: 'z', cornerRadius: 0.008 }
        ));
        for (const sgn of [-1, 1]) {
            const lug = markNamedPart(makeMesh(`top_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matDarkIron));
            lug.position.set(sgn * 0.62, L.wallH - 0.012, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const capRail = markNamedPart(makeMesh(
            'top_cap_ridge',
            makeRoundedBox(1.88, 0.055, 0.14, 0.008, 1, L.smooth),
            matRustPatch
        ));
        capRail.position.set(0, L.wallH + 0.022, 0);
        animGroup.add(capRail);
    } else if (topTrimStyle === 'barbed_rack') {
        const postXs = [-0.78, 0.0, 0.78];
        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            const stem = makeMesh(
                `barb_post_stem_${pi + 1}`,
                makeRoundedBox(0.052, 0.22, 0.052, 0.006, 1, 2.5),
                matDarkIron
            );
            stem.position.set(px, L.wallH + 0.095, 0);
            animGroup.add(stem);

            for (const zSgn of [-1, 1]) {
                makeStrutBetween(
                    `barb_post_arm_${pi + 1}_${zSgn > 0 ? 'f' : 'b'}`,
                    [px, L.wallH + 0.18, 0],
                    [px, L.wallH + 0.42, zSgn * 0.16],
                    0.018, matDarkIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }
        }
        const wireCoords = [
            [L.wallH + 0.30, 0.08], [L.wallH + 0.30, -0.08],
            [L.wallH + 0.41, 0.155], [L.wallH + 0.41, -0.155]
        ];
        for (let wi = 0; wi < wireCoords.length; wi++) {
            const [wy, wz] = wireCoords[wi];
            const wire = makeMesh(
                `barb_wire_strand_${wi + 1}`,
                makeTaperedTube([[-0.96, wy, wz], [0, wy - 0.012, wz], [0.96, wy, wz]], L.rWire, 10, 6, { capEnds: true }),
                matFrame
            );
            animGroup.add(wire);
        }
    } else if (topTrimStyle === 'vent_hood') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hx = sgn * 0.48;
            const hoodBase = markNamedPart(makeMesh(
                `top_exhaust_collar_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.28, 0.012, 1, L.smooth)),
                matRustPatch
            ));
            hoodBase.position.set(hx, L.wallH + 0.105, 0);
            animGroup.add(hoodBase);

            const hoodCap = makeMesh(
                `top_exhaust_cap_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.065, 0.34, 0.010, 1, L.smooth)),
                matDarkIron
            );
            hoodCap.position.set(hx, L.wallH + 0.245, 0.02);
            hoodCap.rotation.x = 0.12;
            animGroup.add(hoodCap);
        }
    }

    // 8. Standard modular 2m snap sockets + analytical architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.55, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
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