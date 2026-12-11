// Asset: makeshift_scrap_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama
// 3-tier salvage fortification: jersey dado + corrugated scrap plates + crest/buttress

export const meta = {
    id: 'makeshift_scrap_wall',
    name: 'Makeshift Scrap Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'barricade_cover', 'tiling_wall'],
    sceneTags: ['scrap', 'wall', 'barricade', 'makeshift', 'fence', 'post_apocalyptic', 'modular', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_yard', options: ['rust_yard', 'desert_raider', 'metro_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.2, step: 0.2 },
        topCrestStyle: { type: 'select', group: 'structure', default: 'barbed_spikes', options: ['none', 'barbed_spikes', 'scrap_shield'] },
        hasRearBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Rust Yard Barricade', values: { colorway: 'rust_yard', accentColor: '', wallHeight: 2.8, topCrestStyle: 'barbed_spikes', hasRearBracing: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'rust_yard', accentColor: '', wallHeight: 2.2, topCrestStyle: 'none', hasRearBracing: false, nightMode: false } },
        grand_max: { label: 'Tall Raider Parapet', values: { colorway: 'desert_raider', accentColor: '', wallHeight: 3.2, topCrestStyle: 'scrap_shield', hasRearBracing: true, nightMode: false } },
        night_or_state: { label: 'Bunker Night Watch', values: { colorway: 'metro_bunker', accentColor: '#FF9E2C', wallHeight: 2.8, topCrestStyle: 'barbed_spikes', hasRearBracing: false, nightMode: true } },
        alt_silhouette: { label: 'Raider Shield Wall', values: { colorway: 'desert_raider', accentColor: '#FF3B6B', wallHeight: 2.6, topCrestStyle: 'scrap_shield', hasRearBracing: false, nightMode: false } }
    },
    relatedAssets: ['scrap_fortress_gate', 'barbed_wire_corner_post', 'salvage_watchtower_platform', 'rusted_oil_drum_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_yard', 'desert_raider', 'metro_bunker'], 'rust_yard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.2, 2.8);
    const topCrestStyle = pick(options.topCrestStyle, ['none', 'barbed_spikes', 'scrap_shield'], 'barbed_spikes');
    const hasRearBracing = options.hasRearBracing !== undefined ? Boolean(options.hasRearBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topCrestStyle, hasRearBracing, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rust_yard: {
            concrete: '#7A8088',
            sheetPrimary: '#4D6B7A',
            sheetRust: '#9A5432',
            sheetAlt: '#C49A3E',
            steel: '#3C434C',
            timber: '#7A5434',
            sandbag: '#B8A27A',
            lamp: '#FF9E2C'
        },
        desert_raider: {
            concrete: '#A6967D',
            sheetPrimary: '#C4683A',
            sheetRust: '#84462A',
            sheetAlt: '#D4A84E',
            steel: '#443E3A',
            timber: '#8A603B',
            sandbag: '#C9B28A',
            lamp: '#FFB347'
        },
        metro_bunker: {
            concrete: '#636A73',
            sheetPrimary: '#475952',
            sheetRust: '#734B39',
            sheetAlt: '#B58E38',
            steel: '#2E343C',
            timber: '#5C4430',
            sandbag: '#8E8878',
            lamp: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_yard;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        dadoH: 0.42,
        dadoD: 0.36,
        capH: 0.14,
        wallD: 0.24,
        postX: 0.78,
        postW: 0.14,
        postD: 0.31,
        slitX: -0.26,
        slitY: wallHeight * 0.67,
        slitW: 0.54,
        slitH: 0.23,
        signX: 0.32,
        signY: wallHeight * 0.64,
        signW: 0.48,
        signH: 0.36,
        braceFootZ: -0.58
    });

    const coreH = L.wallH - L.dadoH - L.capH;
    const coreCenterY = L.dadoH + coreH * 0.5;
    const smoothVal = roleProfile.smoothness || 2.5;

    const matConcrete = makeMat('mat_scrap_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSheetPrimary = makeMat('mat_scrap_sheet_primary', 'primary_surface', {
        color: pal.sheetPrimary, roughness: 0.56, metalness: 0.26, hdrMetalness: 0.46,
        aoYRange: [0, L.wallH], microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSheetRust = makeMat('mat_scrap_sheet_rust', 'secondary_trim', {
        color: pal.sheetRust, roughness: 0.70, metalness: 0.32, hdrMetalness: 0.52,
        aoYRange: [0, L.wallH], microKind: 'metal', weathering: 'subtle'
    });
    const matSheetAlt = makeMat('mat_scrap_sheet_alt', 'secondary_trim', {
        color: pal.sheetAlt, roughness: 0.52, metalness: 0.22, hdrMetalness: 0.40,
        aoYRange: [0, L.wallH], microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_scrap_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH], microKind: 'metal'
    });
    const matTimber = makeMat('mat_scrap_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'wood'
    });
    const matSandbag = makeMat('mat_scrap_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matLampGlass = makeMat('mat_scrap_lamp_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matLampCore = makeMat('mat_scrap_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_scrap_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D9A736';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#24272B';
        const stripeW = Math.round(w * 0.09);
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - h * 0.24, h * 0.24);
            ctx.lineTo(sx - h * 0.24, h * 0.24);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h * 0.76);
            ctx.lineTo(sx + stripeW, h * 0.76);
            ctx.lineTo(sx + stripeW - h * 0.24, h);
            ctx.lineTo(sx - h * 0.24, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2126';
        ctx.fillRect(w * 0.06, h * 0.24, w * 0.88, h * 0.52);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(3, Math.round(w * 0.02));
        ctx.strokeRect(w * 0.09, h * 0.28, w * 0.82, h * 0.44);
        ctx.fillStyle = '#F2E7CC';
        ctx.font = `bold ${Math.round(h * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP OUT', w * 0.5, h * 0.44, w * 0.74);
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.62, w * 0.72);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_yard;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_scrap_concrete) matByName.mat_scrap_concrete.color.set(p.concrete);
        if (matByName.mat_scrap_sheet_primary) matByName.mat_scrap_sheet_primary.color.set(p.sheetPrimary);
        if (matByName.mat_scrap_sheet_rust) matByName.mat_scrap_sheet_rust.color.set(p.sheetRust);
        if (matByName.mat_scrap_sheet_alt) matByName.mat_scrap_sheet_alt.color.set(p.sheetAlt);
        if (matByName.mat_scrap_steel) matByName.mat_scrap_steel.color.set(p.steel);
        if (matByName.mat_scrap_timber) matByName.mat_scrap_timber.color.set(p.timber);
        if (matByName.mat_scrap_sandbag) matByName.mat_scrap_sandbag.color.set(p.sandbag);
        if (matByName.mat_scrap_lamp_core) {
            matByName.mat_scrap_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_scrap_lamp_core, lHex, 0.25);
            setNightEmissive(matByName.mat_scrap_lamp_core, lHex, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Tiers ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matConcrete));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const dadoLipGeo = makeRoundedBox(1.94, 0.065, L.dadoD - 0.05, 0.012, 1, smoothVal);
    const dadoLip = makeMesh('wall_dado_lip', dadoLipGeo, matConcrete);
    dadoLip.position.set(0, L.dadoH + 0.032, 0);
    animGroup.add(dadoLip);
    dadoLipGeo.dispose();

    const coreGeo = makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const coreMesh = markNamedPart(makeMesh('wall_core_bulkhead', coreGeo, matSteel));
    coreMesh.position.set(0, coreCenterY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.capH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
    const topBeam = markNamedPart(makeMesh('wall_top_beam', topBeamGeo, matSteel));
    topBeam.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(topBeam);
    topBeamGeo.dispose();

    // ---- 2. Heavy Salvaged Upright I-Beam Posts (Strictly Inboard of x = ±0.992) ----
    const postH = L.wallH - 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, 2.6));
    const flangeGeo = makeRoundedBox(L.postW + 0.04, 0.14, L.dadoD + 0.04, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matSteel));
        post.position.set(sgn * L.postX, postH * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`wall_post_collar_${tag}`, flangeGeo, matSteel);
        collar.position.set(sgn * L.postX, L.dadoH * 0.52, 0);
        animGroup.add(collar);
    }
    postGeo.dispose();
    flangeGeo.dispose();

    // ---- 3. Asymmetric Layered Salvaged Scrap Plates (Front +Z) ----
    const plateSpecs = [
        { name: 'scrap_plate_lower_l', w: 0.92, h: coreH * 0.54, d: 0.036, x: -0.34, y: L.dadoH + coreH * 0.28, z: L.wallD * 0.5 + 0.016, rz: 0.022, mat: matSheetPrimary },
        { name: 'scrap_plate_lower_r', w: 0.78, h: coreH * 0.50, d: 0.038, x: 0.36, y: L.dadoH + coreH * 0.26, z: L.wallD * 0.5 + 0.036, rz: -0.028, mat: matSheetRust },
        { name: 'scrap_plate_upper_l', w: 0.88, h: coreH * 0.48, d: 0.036, x: -0.30, y: L.dadoH + coreH * 0.74, z: L.wallD * 0.5 + 0.028, rz: -0.016, mat: matSheetRust },
        { name: 'scrap_plate_upper_r', w: 0.80, h: coreH * 0.44, d: 0.034, x: 0.34, y: L.dadoH + coreH * 0.72, z: L.wallD * 0.5 + 0.016, rz: 0.025, mat: matSheetPrimary },
        { name: 'scrap_patch_center', w: 0.44, h: 0.42, d: 0.028, x: -0.02, y: L.dadoH + coreH * 0.46, z: L.wallD * 0.5 + 0.056, rz: 0.048, mat: matSheetAlt }
    ];
    for (const ps of plateSpecs) {
        const g = bakeConvexEdgeHighlight(makeRoundedBox(ps.w, ps.h, ps.d, 0.008, 1, 2.5));
        const m = markNamedPart(makeMesh(ps.name, g, ps.mat));
        m.position.set(ps.x, ps.y, ps.z);
        m.rotation.z = ps.rz;
        animGroup.add(m);
        g.dispose();
    }

    // Corrugation ribs on lower-left salvage sheet
    const ribGeo = makeRoundedBox(0.026, coreH * 0.48, 0.020, 0.006, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const rx = -0.68 + i * 0.135;
        const rib = makeMesh(`scrap_corrugation_${i + 1}`, ribGeo, matSheetPrimary);
        rib.position.set(rx, L.dadoH + coreH * 0.28, L.wallD * 0.5 + 0.038);
        rib.rotation.z = 0.022;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Recessed armored viewing / firing slit on upper-left front face
    const slitGeo = makeRecessedPanel(L.slitW, L.slitH, 0.088, 0.044, 0.052, 0.008);
    const slitMesh = markNamedPart(makeMesh('wall_firing_slit', slitGeo, matSteel));
    slitMesh.position.set(L.slitX, L.slitY, L.wallD * 0.5 + 0.072);
    animGroup.add(slitMesh);
    slitGeo.dispose();

    const rBar = 0.011;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.slitH - 0.06, 8);
    for (const bx of [-0.10, 0.10]) {
        const bar = makeMesh(bx < 0 ? 'slit_rebar_l' : 'slit_rebar_r', barGeo, matSteel);
        bar.position.set(L.slitX + bx, L.slitY, L.wallD * 0.5 + 0.095);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Salvaged hazard road sign plate + crisp canvas decal
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.024, 0.008, 1, 2.6));
    const signMesh = markNamedPart(makeMesh('scrap_sign_plate', signGeo, matSteel));
    signMesh.position.set(L.signX, L.signY, L.wallD * 0.5 + 0.068);
    signMesh.rotation.z = -0.055;
    animGroup.add(signMesh);
    signGeo.dispose();

    mountSurfaceDecal('scrap_sign_graphic', signMesh, matSignDecal, [L.signW * 0.90, L.signH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Front steel strapping & chunky 1.5x rivets
    const strapGeo = makeRoundedBox(1.74, 0.062, 0.024, 0.007, 1, 2.6);
    const frontStrap = makeMesh('front_brace_strap', strapGeo, matSteel);
    frontStrap.position.set(0, L.dadoH + coreH * 0.50, L.wallD * 0.5 + 0.074);
    animGroup.add(frontStrap);
    strapGeo.dispose();

    const rRivet = 0.018;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.15, 0.022, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [
        [-0.78, L.dadoH + coreH * 0.50, L.wallD * 0.5 + 0.088],
        [0.78, L.dadoH + coreH * 0.50, L.wallD * 0.5 + 0.088],
        [-0.22, L.dadoH + coreH * 0.50, L.wallD * 0.5 + 0.088],
        [0.22, L.dadoH + coreH * 0.50, L.wallD * 0.5 + 0.088],
        [-0.78, L.wallH - L.capH * 0.5, L.wallD * 0.5 + 0.044],
        [0.78, L.wallH - L.capH * 0.5, L.wallD * 0.5 + 0.044]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`wall_rivet_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // ---- 4. Rear Face Timber Cross-Planks & Back-3/4 Polish (-Z) ----
    const plankGeo = makeRoundedBox(1.78, 0.17, 0.064, 0.012, 1, 2.4);
    for (const [pi, py] of [[1, L.dadoH + coreH * 0.28], [2, L.dadoH + coreH * 0.74]]) {
        const plank = markNamedPart(makeMesh(`rear_timber_plank_${pi}`, plankGeo, matTimber));
        plank.position.set(0, py, -(L.wallD * 0.5 + 0.034));
        plank.rotation.z = (pi === 1 ? 1 : -1) * 0.014;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const rearSheetGeo = makeRoundedBox(1.12, coreH * 0.42, 0.028, 0.008, 1, 2.5);
    const rearSheet = makeMesh('rear_scrap_patch', rearSheetGeo, matSheetRust);
    rearSheet.position.set(0.06, coreCenterY, -(L.wallD * 0.5 + 0.014));
    rearSheet.rotation.z = -0.02;
    animGroup.add(rearSheet);
    rearSheetGeo.dispose();

    // ---- 5. Conditional Rear Buttress Struts & Sandbag Ballast ----
    const rearBraceNodes = [];
    if (hasRearBracing) {
        const footGeo = makeRoundedBox(0.24, 0.16, 0.28, 0.014, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.postX - 0.04);
            const foot = markNamedPart(makeMesh(`rear_buttress_foot_${tag}`, footGeo, matConcrete));
            foot.position.set(bx, 0.08, L.braceFootZ);
            animGroup.add(foot);
            rearBraceNodes.push(foot);

            const strut = makeStrutBetween(
                `rear_buttress_strut_${tag}`,
                [bx, L.wallH * 0.70, -(L.wallD * 0.5 + 0.01)],
                [bx, 0.10, L.braceFootZ + 0.04],
                [0.044, 0.048],
                matSteel,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            rearBraceNodes.push(strut);
        }
        footGeo.dispose();

        const bagSpecs = [
            { name: 'rear_sandbag_1', x: -0.24, y: 0.11, z: -0.32, ry: 0.12 },
            { name: 'rear_sandbag_2', x: 0.24, y: 0.11, z: -0.33, ry: -0.10 },
            { name: 'rear_sandbag_3', x: 0.0, y: 0.27, z: -0.31, ry: 0.05 }
        ];
        for (const bs of bagSpecs) {
            const bg = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.016, freq: 2.2, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.92, seed: Math.floor(rand() * 999) });
            const bm = makeMesh(bs.name, bg, matSandbag);
            bm.position.set(bs.x, bs.y, bs.z);
            bm.rotation.y = bs.ry;
            animGroup.add(bm);
            rearBraceNodes.push(bm);
            bg.dispose();
        }
    }

    // ---- 6. Conditional Top Crest (Barbed Spikes or Scrap Parapet Shield) ----
    if (topCrestStyle === 'barbed_spikes') {
        const rSpike = 0.032;
        const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.72, 0.14], [0, 0.36]], 6);
        const spikeXs = [-0.78, -0.39, 0.0, 0.39, 0.78];
        for (let i = 0; i < spikeXs.length; i++) {
            const sp = markNamedPart(makeMesh(`crest_spike_${i + 1}`, spikeGeo, matSteel));
            sp.position.set(spikeXs[i], L.wallH - 0.02, (i % 2 === 0 ? 0.03 : -0.02));
            sp.rotation.x = 0.18 + (i % 2) * 0.08;
            sp.rotation.z = (i - 2) * 0.03;
            animGroup.add(sp);
        }
        spikeGeo.dispose();

        const wirePts = [];
        for (let i = 0; i <= 18; i++) {
            const t = i / 18;
            const ang = t * Math.PI * 5.0;
            const wx = -0.84 + t * 1.68;
            const wy = L.wallH + 0.17 + Math.sin(ang) * 0.075;
            const wz = 0.02 + Math.cos(ang) * 0.075;
            wirePts.push([wx, wy, wz]);
        }
        const rWire = 0.011;
        const wireGeo = makeTaperedTube(wirePts, rWire, 36, 6);
        const wireMesh = markNamedPart(makeMesh('crest_barbed_coil', wireGeo, matSteel));
        animGroup.add(wireMesh);
        wireGeo.dispose();
    } else if (topCrestStyle === 'scrap_shield') {
        const shieldPts = [[-0.86, 0], [0.86, 0], [0.80, 0.38], [0.22, 0.44], [-0.18, 0.32], [-0.82, 0.40]];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.048, 0.010, { axis: 'z', cornerRadius: 0.012 }));
        const shieldMesh = markNamedPart(makeMesh('crest_scrap_shield', shieldGeo, matSheetAlt));
        shieldMesh.position.set(0, L.wallH - 0.02, 0.04);
        shieldMesh.rotation.x = 0.14;
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `crest_shield_brace_${tag}`,
                [sgn * 0.58, L.wallH - 0.01, -0.08],
                [sgn * 0.58, L.wallH + 0.24, 0.07],
                0.022,
                matSteel,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // ---- 7. Localized Salvage Cage Lantern (Night Focal Accent <= 5%) ----
    const lanternY = L.wallH - 0.54;
    const lanternZ = L.wallD * 0.5 + 0.16;
    const armMesh = makeMesh('lantern_hook_arm', makeRoundedBox(0.042, 0.042, 0.18, 0.008, 1, 2.5), matSteel);
    armMesh.position.set(-L.postX, lanternY + 0.14, L.wallD * 0.5 + 0.08);
    animGroup.add(armMesh);

    const rLantern = 0.068;
    const capGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.72, 0.055], [0, 0.075]], 8);
    const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matSteel));
    lanternCap.position.set(-L.postX, lanternY + 0.055, lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const glassGeo = makeLatheProfile([[0, -0.06], [rLantern * 0.78, -0.06], [rLantern * 0.88, 0.0], [rLantern * 0.74, 0.06], [0, 0.06]], 10);
    const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matLampGlass, false);
    lanternGlass.position.set(-L.postX, lanternY, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const bulbGeo = makeLatheProfile([[0, -0.038], [0.032, -0.02], [0.034, 0.02], [0, 0.042]], 8);
    const lanternBulb = markNamedPart(makeMesh('lantern_emissive_core', bulbGeo, matLampCore, false));
    lanternBulb.position.set(-L.postX, lanternY, lanternZ);
    animGroup.add(lanternBulb);
    bulbGeo.dispose();

    // ---- 8. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.0, L.dadoH + coreH * 0.5, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([dadoMesh, coreMesh, topBeam], { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (rearBraceNodes.length > 0) {
        addAutoCollider(rearBraceNodes, { name: 'col_rear_brace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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