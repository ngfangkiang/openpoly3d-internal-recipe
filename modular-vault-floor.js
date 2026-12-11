// Asset: modular_vault_floor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_vault_floor',
    name: 'Modular Vault Floor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_deck'],
    sceneTags: ['vault', 'floor', 'modular', 'bunker', 'industrial', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_steel', options: ['bunker_steel', 'gilded_treasury', 'hazard_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.06 },
        deckStyle: { type: 'select', group: 'structure', default: 'vault_seal', options: ['vault_seal', 'armored_plate', 'grate_conduit'] },
        hasCornerClamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Armored Vault Seal', values: { colorway: 'bunker_steel', accentColor: '', slabThickness: 0.30, deckStyle: 'vault_seal', hasCornerClamps: true, nightMode: false } },
        compact_min: { label: 'Slim Armored Deck', values: { colorway: 'bunker_steel', accentColor: '', slabThickness: 0.22, deckStyle: 'armored_plate', hasCornerClamps: false, nightMode: false } },
        grand_max: { label: 'Heavy Treasury Vault', values: { colorway: 'gilded_treasury', accentColor: '', slabThickness: 0.40, deckStyle: 'vault_seal', hasCornerClamps: true, nightMode: false } },
        night_or_state: { label: 'Lit Conduit Grate', values: { colorway: 'bunker_steel', accentColor: '#00E5FF', slabThickness: 0.30, deckStyle: 'grate_conduit', hasCornerClamps: true, nightMode: true } },
        alt_silhouette: { label: 'Foundry Grate Deck', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', slabThickness: 0.34, deckStyle: 'grate_conduit', hasCornerClamps: false, nightMode: false } }
    },
    relatedAssets: ['modular_vault_bulkhead_wall', 'modular_vault_blast_door', 'modular_vault_corner_pillar', 'armored_security_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_steel', 'gilded_treasury', 'hazard_foundry'], 'bunker_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.22, 0.40, 0.30);
    const deckStyle = pick(options.deckStyle, ['vault_seal', 'armored_plate', 'grate_conduit'], 'vault_seal');
    const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, deckStyle, hasCornerClamps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_steel: { concrete: '#646C77', armor: '#4C5562', trim: '#383F49', hardware: '#B4C0CC', brass: '#D4A24C', glow: '#00E5FF' },
        gilded_treasury: { concrete: '#5E6068', armor: '#3D434E', trim: '#2E333C', hardware: '#C4CCD6', brass: '#E2B454', glow: '#FF9E2C' },
        hazard_foundry: { concrete: '#5A5550', armor: '#4A4D52', trim: '#35383D', hardware: '#A8B2BC', brass: '#E09B32', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.45;
    const wth = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabThick: slabThickness,
        topFrameH: 0.044,
        frameW: 0.145,
        insetSpan: 1.992,
        wellSpan: 1.68,
        wellH: 0.048,
        wellRecess: 0.030,
        rHub: 0.44,
        rRingOuter: 0.66,
        rPipe: 0.026,
        rBolt: 0.022
    });

    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: wth, aoYRange: [-L.slabThick, 0]
    });
    const matArmor = makeMat('mat_vault_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines', weathering: wth, aoYRange: [-L.slabThick, 0]
    });
    const matTrim = makeMat('mat_vault_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.58,
        microTexture: true, microKind: 'metal', weathering: wth, aoYRange: [-L.slabThick, 0]
    });
    const matHardware = makeMat('mat_vault_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_armor) matByName.mat_vault_armor.color.set(p.armor);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
        if (matByName.mat_vault_hardware) matByName.mat_vault_hardware.color.set(p.hardware);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.25);
            setNightEmissive(matByName.mat_vault_glow, g, 1.65);
        }
    });

    const subSlabH = L.slabThick - L.topFrameH;
    const subSlab = markNamedPart(makeMesh(
        'vault_sub_slab',
        makeRoundedBox(L.tileW, subSlabH, L.tileD, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    subSlab.position.set(0, -L.topFrameH - subSlabH * 0.5, 0);
    animGroup.add(subSlab);

    const railPosOffset = L.insetSpan * 0.5 - L.frameW * 0.5;
    const railSideLen = L.insetSpan - L.frameW * 2 - 0.008;
    const railNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.insetSpan, L.topFrameH, L.frameW, 0.008, 1, sm));
    const railEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.topFrameH, railSideLen, 0.008, 1, sm));
    const frameS = markNamedPart(makeMesh('vault_frame_s', railNSGeo, matTrim));
    frameS.position.set(0, -L.topFrameH * 0.5, railPosOffset);
    const frameN = markNamedPart(makeMesh('vault_frame_n', railNSGeo, matTrim));
    frameN.position.set(0, -L.topFrameH * 0.5, -railPosOffset);
    const frameE = markNamedPart(makeMesh('vault_frame_e', railEWGeo, matTrim));
    frameE.position.set(railPosOffset, -L.topFrameH * 0.5, 0);
    const frameW = markNamedPart(makeMesh('vault_frame_w', railEWGeo, matTrim));
    frameW.position.set(-railPosOffset, -L.topFrameH * 0.5, 0);
    animGroup.add(frameS, frameN, frameE, frameW);
    railNSGeo.dispose();
    railEWGeo.dispose();

    const wellGeo = makeRecessedPanel(L.wellSpan, L.wellH, L.wellSpan, 0.075, L.wellRecess, 0.006, { upAxis: '+y' });
    const recessWell = markNamedPart(makeMesh('vault_recess_well', wellGeo, matArmor));
    recessWell.position.set(0, -L.wellH * 0.5 - 0.002, 0);
    animGroup.add(recessWell);
    wellGeo.dispose();

    const girderH = Math.min(0.06, subSlabH * 0.32);
    const girderGeo = makeRoundedBox(1.88, girderH, 0.12, 0.008, 1, 2.5);
    for (const [gi, gz] of [[-1, -0.58], [1, 0.58]]) {
        const gMesh = makeMesh(`vault_under_girder_${gi > 0 ? 's' : 'n'}`, girderGeo, matTrim);
        gMesh.position.set(0, -L.slabThick + girderH * 0.5 + 0.004, gz);
        animGroup.add(gMesh);
    }
    girderGeo.dispose();

    const crossGirderGeo = makeRoundedBox(0.12, girderH * 0.85, 1.02, 0.008, 1, 2.5);
    for (const [ci, cx] of [[-1, -0.58], [1, 0.58]]) {
        const cg = makeMesh(`vault_under_cross_${ci > 0 ? 'e' : 'w'}`, crossGirderGeo, matTrim);
        cg.position.set(cx, -L.slabThick + girderH * 0.45 + 0.004, 0);
        animGroup.add(cg);
    }
    crossGirderGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.014, 6);
    const boltCoords = [
        [-0.56, railPosOffset], [0.56, railPosOffset],
        [-0.56, -railPosOffset], [0.56, -railPosOffset],
        [railPosOffset, -0.56], [railPosOffset, 0.56],
        [-railPosOffset, -0.56], [-railPosOffset, 0.56]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const b = makeMesh(`vault_frame_bolt_${i + 1}`, boltGeo, matHardware);
        b.position.set(boltCoords[i][0], -0.002, boltCoords[i][1]);
        animGroup.add(b);
    }
    boltGeo.dispose();

    const ledGeoX = makeRoundedBox(0.28, 0.010, 0.022, 0.003, 1, 2.4);
    const ledGeoZ = makeRoundedBox(0.022, 0.010, 0.28, 0.003, 1, 2.4);
    const ledS = makeMesh('vault_led_s', ledGeoX, matGlow, false);
    ledS.position.set(0, -0.002, railPosOffset - 0.042);
    const ledN = makeMesh('vault_led_n', ledGeoX, matGlow, false);
    ledN.position.set(0, -0.002, -(railPosOffset - 0.042));
    const ledE = makeMesh('vault_led_e', ledGeoZ, matGlow, false);
    ledE.position.set(railPosOffset - 0.042, -0.002, 0);
    const ledW = makeMesh('vault_led_w', ledGeoZ, matGlow, false);
    ledW.position.set(-(railPosOffset - 0.042), -0.002, 0);
    animGroup.add(ledS, ledN, ledE, ledW);
    ledGeoX.dispose();
    ledGeoZ.dispose();

    const wellFloorY = -L.wellRecess - 0.002;

    if (deckStyle === 'vault_seal') {
        const outerRingGeo = makeLatheProfile([
            [0, 0], [L.rRingOuter, 0], [L.rRingOuter, 0.020],
            [L.rRingOuter - 0.04, 0.028], [L.rHub + 0.06, 0.028],
            [L.rHub + 0.02, 0.016], [0, 0.016]
        ], 24);
        const outerRing = markNamedPart(makeMesh('vault_seal_ring', outerRingGeo, matTrim));
        outerRing.position.set(0, wellFloorY - 0.004, 0);
        animGroup.add(outerRing);
        outerRingGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, 0], [L.rHub, 0], [L.rHub, 0.022],
            [L.rHub - 0.03, 0.029], [0, 0.029]
        ], 24);
        const hubMesh = markNamedPart(makeMesh('vault_seal_hub', hubGeo, matArmor));
        hubMesh.position.set(0, wellFloorY - 0.002, 0);
        animGroup.add(hubMesh);
        hubGeo.dispose();

        const brassBezel = makeMesh('vault_seal_bezel', new THREE.TorusGeometry(L.rHub + 0.01, 0.014, 8, 24), matBrass);
        brassBezel.rotation.x = Math.PI * 0.5;
        brassBezel.position.set(0, wellFloorY + 0.024, 0);
        animGroup.add(brassBezel);

        const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.020, 0.24, 0.006, 1, sm));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const sp = makeMesh(`vault_seal_spoke_${i + 1}`, spokeGeo, matBrass);
            sp.position.set(Math.sin(ang) * 0.54, wellFloorY + 0.020, Math.cos(ang) * 0.54);
            sp.rotation.y = ang;
            animGroup.add(sp);
        }
        spokeGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.022, 0.095, 0.006, 1, sm));
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) * 0.25;
            const lug = makeMesh(`vault_seal_lug_${i + 1}`, lugGeo, matHardware);
            lug.position.set(Math.sin(ang) * (L.rRingOuter - 0.02), wellFloorY + 0.021, Math.cos(ang) * (L.rRingOuter - 0.02));
            lug.rotation.y = ang;
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const emblemMat = makeCanvasDecal('mat_vault_emblem', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = pal.hardware;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = pal.brass;
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('V-01', cx, cy - 12, w * 0.56);
            ctx.fillStyle = pal.hardware;
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('LOCKED', cx, cy + 28, w * 0.52);
        }, { width: 256, height: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.42, metalness: 0.25 });
        mountSurfaceDecal('vault_emblem_decal', hubMesh, emblemMat, [L.rHub * 1.55, L.rHub * 1.55], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else if (deckStyle === 'armored_plate') {
        const qPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.026, 0.68, 0.010, 1, sm));
        const qOffsets = [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]];
        for (let i = 0; i < qOffsets.length; i++) {
            const qp = markNamedPart(makeMesh(`vault_quad_plate_${i + 1}`, qPlateGeo, matArmor));
            qp.position.set(qOffsets[i][0], wellFloorY + 0.014, qOffsets[i][1]);
            animGroup.add(qp);
        }
        qPlateGeo.dispose();

        const bossGeo = makeLatheProfile([[0, 0], [0.16, 0], [0.16, 0.022], [0.13, 0.028], [0, 0.028]], 16);
        const centerBoss = markNamedPart(makeMesh('vault_center_boss', bossGeo, matTrim));
        centerBoss.position.set(0, wellFloorY, 0);
        animGroup.add(centerBoss);
        bossGeo.dispose();

        const centerRing = makeMesh('vault_center_ring', new THREE.TorusGeometry(0.11, 0.014, 6, 16), matBrass);
        centerRing.rotation.x = Math.PI * 0.5;
        centerRing.position.set(0, wellFloorY + 0.026, 0);
        animGroup.add(centerRing);
    } else {
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, 1.52, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        for (const [pi, pz] of [[1, -0.38], [2, 0], [3, 0.38]]) {
            const pipe = makeMesh(`vault_conduit_pipe_${pi}`, pipeGeo, pi === 2 ? matBrass : matHardware);
            pipe.position.set(0, wellFloorY + 0.010, pz);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();

        const glowBarGeo = makeRoundedBox(1.44, 0.008, 0.024, 0.002, 1, 2.2);
        for (const [gi, gz] of [[1, -0.19], [2, 0.19]]) {
            const gb = makeMesh(`vault_conduit_glow_${gi}`, glowBarGeo, matGlow, false);
            gb.position.set(0, wellFloorY + 0.004, gz);
            animGroup.add(gb);
        }
        glowBarGeo.dispose();

        const grateRailGeo = makeRoundedBox(0.055, 0.024, 1.48, 0.005, 1, sm);
        for (const [ri, rx] of [[1, -0.71], [2, 0.71]]) {
            const gr = makeMesh(`vault_grate_rail_${ri}`, grateRailGeo, matTrim);
            gr.position.set(rx, wellFloorY + 0.018, 0);
            animGroup.add(gr);
        }
        grateRailGeo.dispose();

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.44, 0.014, 0.085, 0.004, 1, sm));
        for (let i = 0; i < 6; i++) {
            const sz = -0.60 + i * 0.24;
            const slat = markNamedPart(makeMesh(`vault_grate_slat_${i + 1}`, slatGeo, matHardware));
            slat.position.set(0, wellFloorY + 0.023, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    if (deckStyle !== 'vault_seal') {
        const stencilMat = makeCanvasDecal('mat_vault_stencil', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = pal.brass;
            for (let x = 12; x < w - 12; x += 36) {
                ctx.fillRect(x, 12, 18, 12);
                ctx.fillRect(x, h - 24, 18, 12);
            }
            ctx.fillStyle = pal.hardware;
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DECK SEC-04', w * 0.5, h * 0.5, w * 0.84);
        }, { width: 256, height: 96, alphaTest: 0.35, roughness: 0.52, metalness: 0.15 });
        mountSurfaceDecal('vault_stencil_decal', frameS, stencilMat, [0.42, 0.095], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.012], conformToSurface: 'auto'
        });
    }

    if (hasCornerClamps) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.022, 0.18, 0.010, 1, sm));
        const clampBoltGeo = new THREE.CylinderGeometry(0.024, 0.026, 0.016, 6);
        const cornerCoords = [[-0.86, -0.86], [0.86, -0.86], [-0.86, 0.86], [0.86, 0.86]];
        for (let i = 0; i < cornerCoords.length; i++) {
            const [cx, cz] = cornerCoords[i];
            const cl = markNamedPart(makeMesh(`vault_corner_clamp_${i + 1}`, clampGeo, matBrass));
            cl.position.set(cx, -0.008, cz);
            const cb = makeMesh(`vault_corner_bolt_${i + 1}`, clampBoltGeo, matHardware);
            cb.position.set(cx, 0.002, cz);
            animGroup.add(cl, cb);
        }
        clampGeo.dispose();
        clampBoltGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_vault_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}