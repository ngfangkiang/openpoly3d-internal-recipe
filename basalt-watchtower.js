// Asset: basalt_watchtower | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Tapered volcanic basalt watchtower diorama with recessed embrasures, corbeled gallery, and signal beacon.
export const meta = {
    id: 'basalt_watchtower',
    name: 'Basalt Watchtower',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'beacon_signal'],
    sceneTags: ['watchtower', 'basalt', 'volcanic', 'fortress', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'ash_slate', 'magma_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.8, min: 5.4, max: 8.2, step: 0.7 },
        hasBeaconAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasOuterButtresses: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Watchtower', values: { colorway: 'obsidian_ember', accentColor: '', towerHeight: 6.8, hasBeaconAndBanner: true, hasOuterButtresses: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ash Outpost Spire', values: { colorway: 'ash_slate', accentColor: '', towerHeight: 5.4, hasBeaconAndBanner: false, hasOuterButtresses: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Magma Citadel', values: { colorway: 'magma_citadel', accentColor: '', towerHeight: 8.2, hasBeaconAndBanner: true, hasOuterButtresses: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Signal Beacon', values: { colorway: 'obsidian_ember', accentColor: '#FF6B1A', towerHeight: 6.8, hasBeaconAndBanner: true, hasOuterButtresses: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bastion Buttress Tower', values: { colorway: 'ash_slate', accentColor: '#00E5FF', towerHeight: 7.5, hasBeaconAndBanner: false, hasOuterButtresses: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_gate', 'magma_forge_anvil', 'basalt_column_cluster', 'volcanic_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'ash_slate', 'magma_citadel'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.4, 8.2, 6.8);
    const hasBeaconAndBanner = options.hasBeaconAndBanner !== undefined ? Boolean(options.hasBeaconAndBanner) : true;
    const hasOuterButtresses = options.hasOuterButtresses !== undefined ? Boolean(options.hasOuterButtresses) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasBeaconAndBanner, hasOuterButtresses, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { basalt: '#3E434D', trim: '#5B626E', timber: '#5A3B28', iron: '#323842', brass: '#C99545', banner: '#B83238', obsidian: '#1E2530', glow: '#FF6B1A' },
        ash_slate: { basalt: '#4E5560', trim: '#6D7582', timber: '#564234', iron: '#39404A', brass: '#C6A156', banner: '#355E7D', obsidian: '#242D38', glow: '#FF9E2C' },
        magma_citadel: { basalt: '#333038', trim: '#514A54', timber: '#4D2F24', iron: '#2A2D36', brass: '#D49A42', banner: '#C43E28', obsidian: '#1A1C26', glow: '#FF4E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const plinthStepH = 0.20 * S;
    const plinthTopY = plinthH + plinthStepH - 0.02 * S;
    const shaftH = (towerHeight - 1.75) * S;
    const shaftBaseY = plinthTopY - 0.03 * S;
    const shaftTopY = shaftBaseY + shaftH;
    const wallTaper = 0.88;
    const shaftW = 2.55 * S;
    const shaftD = 2.55 * S;
    const deckY = shaftTopY + 0.34 * S;
    const deckH = 0.28 * S;
    const deckTopY = deckY + deckH * 0.5;
    const deckW = shaftW * wallTaper + 0.92 * S;
    const deckD = shaftD * wallTaper + 0.92 * S;

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: 4.55 * S, plinthD: 4.55 * S, plinthH,
        plinthStepW: 3.95 * S, plinthStepD: 3.95 * S, plinthStepH,
        plinthTopY,
        shaftW, shaftD, shaftH, shaftBaseY, shaftTopY,
        dadoH: 0.72 * S,
        corbelH: 0.38 * S,
        deckW, deckD, deckH, deckY, deckTopY,
        merlonH: 0.64 * S,
        portalW: 1.08 * S, portalH: 1.54 * S, portalD: 0.34 * S,
        hasBeaconAndBanner: hasBeaconAndBanner ? 1 : 0,
        hasOuterButtresses: hasOuterButtresses ? 1 : 0
    });

    const zWallAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.shaftD * 0.5 * (1 - (1 - L.wallTaper) * u);
    };
    const xWallAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.wallTaper) * u);
    };

    const matBasalt = makeMat('mat_tower_basalt', 'stone_mineral', { color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle' });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone' });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.banner, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matObsidian = makeMat('mat_tower_obsidian', 'glass_clear', { color: pal.obsidian, roughness: 0.12, metalness: 0.35 });
    const matEmber = makeMat('mat_tower_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_basalt) matByName.mat_tower_basalt.color.set(p.basalt);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_obsidian) matByName.mat_tower_obsidian.color.set(p.obsidian);
        if (matByName.mat_tower_ember) {
            matByName.mat_tower_ember.color.set(g);
            setDayEmissive(matByName.mat_tower_ember, g, 0.28);
            setNightEmissive(matByName.mat_tower_ember, g, 1.55);
        }
    });

    // 1. Stepped Volcanic Plinth & Clustered Hexagonal Basalt Columns
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.96), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = markNamedPart(makeMesh('tower_plinth_step', makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.08 * S, 2, 2.4, 0.95), matTrim));
    plinthStep.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthStep);

    const colCoords = [
        [-1.82, -1.82, 0.72, 0.24], [-1.52, -1.94, 0.48, 0.19], [1.82, -1.82, 0.68, 0.23],
        [1.92, -1.48, 0.44, 0.18], [-1.84, 1.78, 0.56, 0.21], [1.84, 1.78, 0.62, 0.22]
    ];
    for (let ci = 0; ci < colCoords.length; ci++) {
        const [cx, cz, ch, rCol] = colCoords[ci];
        const colH = ch * S;
        const rC = rCol * S;
        const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rC, 0], [rC * 0.96, colH * 0.88], [rC * 0.82, colH], [0, colH]
        ], 6)));
        const colMesh = makeMesh(`basalt_column_${ci + 1}`, colGeo, ci % 2 === 0 ? matBasalt : matTrim);
        const clampedX = Math.max(-(L.plinthW * 0.5 - rC - 0.06 * S), Math.min(L.plinthW * 0.5 - rC - 0.06 * S, cx * S));
        const clampedZ = Math.max(-(L.plinthD * 0.5 - rC - 0.06 * S), Math.min(L.plinthD * 0.5 - rC - 0.06 * S, cz * S));
        colMesh.position.set(clampedX, L.plinthH - 0.04 * S, clampedZ);
        colMesh.rotation.set((rand() - 0.5) * 0.06, ci * 0.52, (rand() - 0.5) * 0.06);
        animGroup.add(colMesh);
    }

    // 2. Main Tapered Basalt Shaft, Dado Skirt, Stringcourse & Corner Quoins
    const shaft = markNamedPart(makeMesh('tower_main_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.wallTaper), matBasalt));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const dado = makeMesh('tower_stone_dado', makeRoundedBox(L.shaftW + 0.24 * S, L.dadoH, L.shaftD + 0.24 * S, 0.08 * S, 2, 2.45, 0.90), matTrim);
    dado.position.set(0, L.shaftBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const midBeltY = L.shaftBaseY + L.shaftH * 0.54;
    const midHalfW = xWallAtY(midBeltY);
    const midBelt = makeMesh('tower_mid_stringcourse', bakeConvexEdgeHighlight(makeRoundedBox(midHalfW * 2 + 0.24 * S, 0.20 * S, midHalfW * 2 + 0.24 * S, 0.04 * S, 2, 2.5)), matTrim);
    midBelt.position.set(0, midBeltY, 0);
    animGroup.add(midBelt);

    const bandIron = makeMesh('tower_iron_girdle', bakeConvexEdgeHighlight(makeRoundedBox(midHalfW * 2 + 0.28 * S, 0.08 * S, midHalfW * 2 + 0.28 * S, 0.02 * S, 1, 2.6)), matIron);
    bandIron.position.set(0, midBeltY, 0);
    animGroup.add(bandIron);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.32 * S, 0.04 * S, 1, 2.45));
    const quoinRows = Math.max(4, Math.floor(L.shaftH / (0.95 * S)));
    for (let r = 0; r < quoinRows; r++) {
        const qy = L.shaftBaseY + L.dadoH + 0.36 * S + (r / quoinRows) * (L.shaftH - L.dadoH - 0.65 * S);
        const qx = xWallAtY(qy) - 0.04 * S;
        const qz = zWallAtY(qy) - 0.04 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${r}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, r % 2 === 0 ? matTrim : matBasalt);
                q.position.set(sx * qx, qy, sz * qz);
                q.scale.set(r % 2 === 0 ? 1.15 : 0.92, 1.0, r % 2 === 0 ? 0.92 : 1.15);
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // 3. Recessed Armored Entry Portal, Steps & 512px Lintel Crest Decal
    const portalBotY = L.plinthTopY - 0.01 * S;
    const zPortalWall = zWallAtY(portalBotY);
    const portalRecessDepth = 0.16 * S;
    const portalCenterZ = zPortalWall + (L.portalD * 0.5 - (L.portalD - portalRecessDepth)) + 0.06 * S;
    const portalFrame = markNamedPart(makeMesh('tower_entry_portal', makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.14 * S, portalRecessDepth, 0.025 * S), matTrim));
    portalFrame.position.set(0, portalBotY + L.portalH * 0.5, portalCenterZ);
    animGroup.add(portalFrame);

    const doorLeaf = makeMesh('tower_iron_door', makeRoundedBox(L.portalW - 0.30 * S, L.portalH - 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(0, portalBotY + L.portalH * 0.5 - 0.02 * S, portalCenterZ + L.portalD * 0.5 - portalRecessDepth + 0.04 * S);
    animGroup.add(doorLeaf);

    for (const [si, syOff] of [[1, -0.34 * S], [2, 0.02 * S], [3, 0.36 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, makeRoundedBox(L.portalW - 0.34 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6), matIron);
        strap.position.set(0, portalBotY + L.portalH * 0.5 + syOff, portalCenterZ + L.portalD * 0.5 - portalRecessDepth + 0.085 * S);
        animGroup.add(strap);
    }

    const doorRing = makeMesh('door_ring_pull', makeLatheProfile([
        [0, -0.02 * S], [0.065 * S, -0.02 * S], [0.065 * S, 0.02 * S], [0, 0.02 * S]
    ], 10), matBrass);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0.18 * S, portalBotY + L.portalH * 0.48, portalCenterZ + L.portalD * 0.5 - portalRecessDepth + 0.11 * S);
    animGroup.add(doorRing);

    const portalArchCap = makeMesh('tower_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.portalW + 0.24 * S, 0.26 * S, L.portalD + 0.14 * S, 0.04 * S, 2, 2.4)), matBasalt);
    portalArchCap.position.set(0, portalBotY + L.portalH + 0.10 * S, portalCenterZ + 0.03 * S);
    animGroup.add(portalArchCap);

    const step1Z = Math.min(L.plinthD * 0.5 - 0.22 * S, portalCenterZ + L.portalD * 0.5 + 0.22 * S);
    const entryStep = makeMesh('tower_entry_step', makeRoundedBox(L.portalW + 0.28 * S, 0.18 * S, 0.42 * S, 0.03 * S, 1, 2.45), matTrim);
    entryStep.position.set(0, L.plinthH + 0.08 * S, step1Z);
    animGroup.add(entryStep);

    const crestMat = makeCanvasDecal('mat_watchtower_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B2F38', primaryColor: '#D49A42', accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('tower_lintel_crest', portalArchCap, crestMat, [0.36 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Recessed Arrow-Slit Embrasures on All 4 Faces (4-View Polish)
    const slitY = L.shaftBaseY + L.shaftH * 0.74;
    const slitZ = zWallAtY(slitY);
    const slitX = xWallAtY(slitY);
    const slopeTilt = Math.atan2(L.shaftD * 0.5 * (1 - L.wallTaper), L.shaftH);
    const slitFrameGeo = makeRecessedPanel(0.56 * S, 1.06 * S, 0.22 * S, 0.12 * S, 0.12 * S, 0.02 * S);
    const slitGlowGeo = makeRoundedBox(0.24 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const slitSillGeo = makeRoundedBox(0.68 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const slitBarGeo = makeRoundedBox(0.035 * S, 0.74 * S, 0.035 * S, 0.008 * S, 1, 2.6);

    const slitSpecs = [
        [1, 0, slitZ + 0.06 * S, 0],
        [2, 0, -(slitZ + 0.06 * S), Math.PI],
        [3, slitX + 0.06 * S, 0, Math.PI * 0.5],
        [4, -(slitX + 0.06 * S), 0, -Math.PI * 0.5]
    ];
    for (const [si, sx, sz, ry] of slitSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const sf = makeMesh(`tower_embrasure_${si}`, slitFrameGeo, matTrim);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-slopeTilt);

        const sg = makeMesh(`tower_embrasure_glow_${si}`, slitGlowGeo, matEmber, false);
        sg.position.set(sx + nx * 0.02 * S, slitY, sz + nz * 0.02 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-slopeTilt);

        const sb = makeMesh(`tower_embrasure_bar_${si}`, slitBarGeo, matIron);
        sb.position.set(sx + nx * 0.065 * S, slitY, sz + nz * 0.065 * S);
        sb.rotation.set(0, ry, 0);
        sb.rotateX(-slopeTilt);

        const ss = makeMesh(`tower_embrasure_sill_${si}`, slitSillGeo, matBasalt);
        ss.position.set(sx + nx * 0.04 * S, slitY - 0.54 * S, sz + nz * 0.04 * S);
        ss.rotation.y = ry;
        animGroup.add(sf, sg, sb, ss);
    }
    slitFrameGeo.dispose(); slitGlowGeo.dispose(); slitSillGeo.dispose(); slitBarGeo.dispose();

    // 5. Corbeled Machicolation, Watch Gallery Deck, Crenellations & Top-Down Details
    const corbelRing = makeMesh('tower_corbel_collar', makeRoundedBox(L.shaftW * L.wallTaper + 0.16 * S, L.corbelH, L.shaftD * L.wallTaper + 0.16 * S, 0.06 * S, 2, 2.45, 1.24), matTrim);
    corbelRing.position.set(0, L.shaftTopY + L.corbelH * 0.42, 0);
    animGroup.add(corbelRing);

    const corbelPts = [[-0.08 * S, 0], [0.24 * S, 0], [0.24 * S, 0.42 * S], [-0.18 * S, 0.42 * S], [-0.18 * S, 0.16 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const corbelOff = L.shaftW * L.wallTaper * 0.5 + 0.06 * S;
    for (let f = 0; f < 4; f++) {
        const ang = f * Math.PI * 0.5;
        for (const u of [-0.68 * S, 0, 0.68 * S]) {
            const cb = makeMesh(`tower_corbel_${f}_${u > 0 ? 'p' : u < 0 ? 'n' : 'c'}`, corbelGeo, matBasalt);
            cb.position.set(
                Math.sin(ang) * corbelOff + Math.cos(ang) * u,
                L.shaftTopY - 0.08 * S,
                Math.cos(ang) * corbelOff - Math.sin(ang) * u
            );
            cb.rotation.y = ang + Math.PI;
            animGroup.add(cb);
        }
    }
    corbelGeo.dispose();

    const galleryDeck = markNamedPart(makeMesh('tower_gallery_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.4), matBasalt));
    galleryDeck.position.set(0, L.deckY, 0);
    animGroup.add(galleryDeck);

    const parapetWallH = 0.34 * S;
    const parapetThick = 0.24 * S;
    const pSpanX = L.deckW - 0.14 * S;
    const pSpanZ = L.deckD - 0.14 * S;
    const paraZGeo = makeRoundedBox(pSpanX, parapetWallH, parapetThick, 0.04 * S, 1, 2.45);
    const paraXGeo = makeRoundedBox(parapetThick, parapetWallH, pSpanZ - parapetThick * 1.9, 0.04 * S, 1, 2.45);
    for (const sz of [-1, 1]) {
        const pz = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, paraZGeo, matTrim);
        pz.position.set(0, L.deckTopY + parapetWallH * 0.5 - 0.02 * S, sz * (pSpanZ * 0.5 - parapetThick * 0.5));
        animGroup.add(pz);
    }
    for (const sx of [-1, 1]) {
        const px = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, paraXGeo, matTrim);
        px.position.set(sx * (pSpanX * 0.5 - parapetThick * 0.5), L.deckTopY + parapetWallH * 0.5 - 0.02 * S, 0);
        animGroup.add(px);
    }
    paraZGeo.dispose(); paraXGeo.dispose();

    const cornerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.merlonH, 0.56 * S, 0.05 * S, 2, 2.4));
    const midMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.merlonH * 0.86, 0.30 * S, 0.04 * S, 2, 2.4));
    const merlonY = L.deckTopY + parapetWallH + L.merlonH * 0.34;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cm = makeMesh(`merlon_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerMerlonGeo, matBasalt);
            cm.position.set(sx * (pSpanX * 0.5 - 0.24 * S), merlonY, sz * (pSpanZ * 0.5 - 0.24 * S));
            animGroup.add(cm);
        }
    }
    for (const [mi, mx, mz, ry] of [
        [1, 0, pSpanZ * 0.5 - 0.14 * S, 0],
        [2, 0, -(pSpanZ * 0.5 - 0.14 * S), 0],
        [3, pSpanX * 0.5 - 0.14 * S, 0, Math.PI * 0.5],
        [4, -(pSpanX * 0.5 - 0.14 * S), 0, Math.PI * 0.5]
    ]) {
        const mm = makeMesh(`merlon_mid_${mi}`, midMerlonGeo, matBasalt);
        mm.position.set(mx, merlonY - 0.04 * S, mz);
        mm.rotation.y = ry;
        animGroup.add(mm);
    }
    cornerMerlonGeo.dispose(); midMerlonGeo.dispose();

    // Top-Down Deck Details: Central Hex Hearth Dais + Rear-Left Stair Hatch
    const hearthDais = makeMesh('deck_hearth_dais', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.72 * S, 0.14 * S], [0.58 * S, 0.18 * S], [0, 0.18 * S]
    ], 6))), matTrim);
    hearthDais.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(hearthDais);

    const stairHatch = makeMesh('deck_stair_hatch', makeRoundedBox(0.68 * S, 0.12 * S, 0.78 * S, 0.03 * S, 1, 2.5), matTimber);
    stairHatch.position.set(-0.78 * S, L.deckTopY + 0.04 * S, -0.74 * S);
    const hatchFrame = makeMesh('deck_hatch_frame', makeRoundedBox(0.76 * S, 0.08 * S, 0.86 * S, 0.02 * S, 1, 2.5), matIron);
    hatchFrame.position.set(-0.78 * S, L.deckTopY + 0.01 * S, -0.74 * S);
    animGroup.add(stairHatch, hatchFrame);

    // 6. Conditional Structure Knob: Heavy Outer Basalt Buttresses & Plinth-Clamped Braziers
    if (hasOuterButtresses) {
        const butPts = [[-0.08 * S, 0], [0.84 * S, 0], [0.72 * S, 0.52 * S], [0.24 * S, L.shaftH * 0.52], [-0.08 * S, L.shaftH * 0.56]];
        const butGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(butPts, 0.44 * S, 0.035 * S, { axis: 'x', cornerRadius: 0.03 * S }));
        const butSpecs = [
            ['fl', 1, 1, Math.PI * 0.25], ['fr', -1, 1, -Math.PI * 0.25],
            ['bl', 1, -1, Math.PI * 0.75], ['br', -1, -1, -Math.PI * 0.75]
        ];
        for (const [tag, sx, sz, ry] of butSpecs) {
            const bm = makeMesh(`tower_buttress_${tag}`, butGeo, matTrim);
            bm.position.set(sx * (L.shaftW * 0.46), L.plinthTopY - 0.03 * S, sz * (L.shaftD * 0.46));
            bm.rotation.y = ry;
            animGroup.add(bm);
        }
        butGeo.dispose();

        const rBowl = 0.26 * S;
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.16 * S, 0.14 * S], [0.11 * S, 0.46 * S],
            [rBowl, 0.58 * S], [rBowl * 1.04, 0.72 * S], [rBowl * 0.86, 0.72 * S], [0, 0.60 * S]
        ], 10);
        const coalGeo = makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15 }));
        const bxClamp = Math.min(1.48 * S, L.plinthW * 0.5 - rBowl - 0.12 * S);
        const bzClamp = Math.min(1.78 * S, L.plinthD * 0.5 - rBowl - 0.12 * S);
        for (const sgn of [-1, 1]) {
            const br = makeMesh(`plinth_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierGeo, matIron);
            br.position.set(sgn * bxClamp, L.plinthH - 0.02 * S, bzClamp);
            const cl = makeMesh(`plinth_brazier_ember_${sgn > 0 ? 'l' : 'r'}`, coalGeo, matEmber, false);
            cl.position.set(sgn * bxClamp, L.plinthH + 0.66 * S, bzClamp);
            animGroup.add(br, cl);
        }
        brazierGeo.dispose(); coalGeo.dispose();
    }

    // 7. Conditional Structure Knob: Crown Signal Beacon, Asymmetric Side Hoist & Skinned War Banner
    if (hasBeaconAndBanner) {
        const beaconBaseY = L.deckTopY + 0.14 * S;
        const cageY = beaconBaseY + 0.62 * S;
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            makeStrutBetween(`beacon_leg_${k + 1}`, [
                Math.cos(ang) * 0.52 * S, beaconBaseY - 0.02 * S, Math.sin(ang) * 0.52 * S
            ], [
                Math.cos(ang) * 0.36 * S, cageY + 0.34 * S, Math.sin(ang) * 0.36 * S
            ], 0.045 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        }

        const rCage = 0.44 * S;
        const cageBowl = markNamedPart(makeMesh('beacon_iron_cage', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [rCage, 0.18 * S], [rCage * 1.06, 0.36 * S], [rCage * 0.88, 0.36 * S], [0, 0.16 * S]
        ], 10), matIron));
        cageBowl.position.set(0, cageY - 0.08 * S, 0);
        animGroup.add(cageBowl);

        const rCore = 0.28 * S;
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeFaceted(makeSmoothBlob(rCore, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.0, scaleY: 1.38, scaleZ: 1.0 })), matEmber, false));
        beaconCore.position.set(0, cageY + 0.34 * S, 0);
        animGroup.add(beaconCore);

        const crystalShards = [
            [0.20, 0.16, 0.12, 0.12, 0.35], [-0.18, 0.14, -0.14, 0.11, -0.32], [0.06, 0.18, -0.20, 0.10, 0.25]
        ];
        for (let sh = 0; sh < crystalShards.length; sh++) {
            const [sx, sy, sz, rSh, tilt] = crystalShards[sh];
            const shard = makeMesh(`beacon_obsidian_shard_${sh + 1}`, makeFaceted(makeLatheProfile([
                [0, 0], [rSh * S, 0.12 * S], [rSh * 0.45 * S, 0.42 * S], [0, 0.52 * S]
            ], 5)), matObsidian);
            shard.position.set(sx * S, cageY + sy * S, sz * S);
            shard.rotation.set(tilt, sh * 1.8, -tilt * 0.8);
            animGroup.add(shard);
        }

        // Hero Asymmetric Accent #1 (+X side): Iron-Braced Timber Hoist Arm + Hanging Signal Lantern
        const hoistY = L.deckY - 0.04 * S;
        const hoistX = L.deckW * 0.5 - 0.06 * S;
        const hoistTipX = hoistX + 0.96 * S;
        makeStrutBetween('hoist_beam_top', [hoistX - 0.12 * S, hoistY + 0.12 * S, 0.22 * S], [hoistTipX, hoistY + 0.12 * S, 0.22 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_brace_diag', [xWallAtY(hoistY - 0.86 * S) - 0.04 * S, hoistY - 0.86 * S, 0.22 * S], [hoistTipX - 0.24 * S, hoistY + 0.10 * S, 0.22 * S], 0.048 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const rPulley = 0.14 * S;
        const pulley = makeMesh('hoist_pulley_wheel', makeLatheProfile([
            [0, -0.04 * S], [rPulley, -0.04 * S], [rPulley * 0.82, 0], [rPulley, 0.04 * S], [0, 0.04 * S]
        ], 10), matBrass);
        pulley.rotation.x = Math.PI * 0.5;
        pulley.position.set(hoistTipX - 0.08 * S, hoistY - 0.04 * S, 0.22 * S);
        animGroup.add(pulley);

        const lanternY = hoistY - 0.68 * S;
        makeStrutBetween('hoist_lantern_chain', [hoistTipX - 0.08 * S, hoistY - 0.14 * S, 0.22 * S], [hoistTipX - 0.08 * S, lanternY + 0.18 * S, 0.22 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternCap = makeMesh('hoist_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.10 * S], [0, 0.14 * S]
        ], 6), matIron);
        lanternCap.position.set(hoistTipX - 0.08 * S, lanternY + 0.12 * S, 0.22 * S);
        const lanternCore = makeMesh('hoist_lantern_glow', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matEmber, false);
        lanternCore.position.set(hoistTipX - 0.08 * S, lanternY, 0.22 * S);
        const lanternBot = makeMesh('hoist_lantern_base', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
        lanternBot.position.set(hoistTipX - 0.08 * S, lanternY - 0.14 * S, 0.22 * S);
        animGroup.add(lanternCap, lanternCore, lanternBot);

        // Hero Asymmetric Accent #2 (-X side): Skinned Volcanic War Banner
        const banY = L.shaftBaseY + L.shaftH * 0.84;
        const banX = -(xWallAtY(banY) + 0.08 * S);
        makeStrutBetween('banner_arm_bracket', [banX + 0.18 * S, banY, 0.42 * S], [banX - 0.62 * S, banY, 0.42 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.48 * S, 0.022 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
            curveZ: 0.06 * S, wrapCurvX: 0.45, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('tower_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(banX - 0.34 * S, banY - 0.02 * S, 0.42 * S);
        bannerRig.mesh.receiveShadow = false;
    }

    // 8. Standard Building & Fortification Sockets + Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, step1Z + 0.26 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + (hasBeaconAndBanner ? 1.38 * S : 0.18 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.deckW * 0.34, L.deckTopY, L.deckD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });
    addSocket('vfx_emitter', animGroup, [0, L.deckTopY + (hasBeaconAndBanner ? 0.96 * S : 0.24 * S), 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinth, shaft], { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(galleryDeck, { name: 'col_watchtower_gallery', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}