// Asset: canal_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m vaulted masonry canal bridge with sculpted voussoir arch, lathe balusters, and wrought-iron lanterns.

export const meta = {
    id: 'canal_stone_bridge',
    name: 'Canal Stone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'canal_arch'],
    sceneTags: ['bridge', 'canal', 'stone', 'arch', 'masonry', 'venetian', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'venetian_limestone', options: ['venetian_limestone', 'mossy_granite', 'terracotta_canal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.50, step: 0.05 },
        balustersPerBay: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Venetian Canal Bridge', values: { colorway: 'venetian_limestone', accentColor: '', archHeight: 1.15, balustersPerBay: 3, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Footbridge Span', values: { colorway: 'venetian_limestone', accentColor: '', archHeight: 0.85, balustersPerBay: 2, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'High-Arch Grand Bridge', values: { colorway: 'terracotta_canal', accentColor: '', archHeight: 1.50, balustersPerBay: 4, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Canal Night', values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', archHeight: 1.20, balustersPerBay: 3, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Mossy Stone Arch', values: { colorway: 'mossy_granite', accentColor: '#00E5FF', archHeight: 1.05, balustersPerBay: 2, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['canal_stone_retaining_wall', 'canal_wooden_gondola_dock', 'wrought_iron_canal_lamp', 'stone_aqueduct_arch_segment'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['venetian_limestone', 'mossy_granite', 'terracotta_canal'], 'venetian_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.50, 1.15);
    const balustersPerBay = clampInt(options.balustersPerBay, 2, 4, 3);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, balustersPerBay, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        venetian_limestone: {
            stone: '#C6BCA8', trim: '#E2DAC9', cobble: '#7B7F86', base: '#6E716A',
            iron: '#343B44', brass: '#D4A24C', glow: '#FF9E2C', crestBg: '#3A4656'
        },
        mossy_granite: {
            stone: '#7A8288', trim: '#9DA5AB', cobble: '#555B63', base: '#4D5C4E',
            iron: '#2E343C', brass: '#C49A48', glow: '#FFB347', crestBg: '#2F463B'
        },
        terracotta_canal: {
            stone: '#B2765B', trim: '#DDD0BC', cobble: '#6A6562', base: '#6E5A4E',
            iron: '#38383E', brass: '#D8A84E', glow: '#FF922B', crestBg: '#6B342A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.venetian_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckBotY = archHeight + 0.30;
    const deckThick = 0.22;
    const deckTopY = deckBotY + deckThick;
    const walkH = 0.18;
    const walkTopY = deckTopY + walkH;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.76,
        walkW: 0.78,
        bridgeW: 5.32,
        archH: archHeight,
        archHalfSpan: 1.92,
        springY: 0.26,
        deckBotY,
        deckThick,
        deckTopY,
        walkH,
        walkTopY,
        parapetX: 2.50,
        parapetBaseH: 0.16,
        balusterH: 0.56,
        parapetCapH: 0.12,
        parapetTopY: walkTopY + 0.84,
        balustersPerBay,
        hasLanterns
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_bridge_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'stone_mineral', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matWaterline = makeMat('mat_bridge_waterline', 'stone_mineral', {
        color: pal.base, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.14, rad * 0.40, Math.PI, 0, false);
        ctx.lineTo(cx + rad * 0.40, cy + rad * 0.36);
        ctx.lineTo(cx + rad * 0.20, cy + rad * 0.36);
        ctx.arc(cx, cy + rad * 0.36, rad * 0.20, 0, Math.PI, true);
        ctx.lineTo(cx - rad * 0.40, cy + rad * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CANALE', cx, cy - rad * 0.34, w * 0.58);
    }, {
        size: 256, roughness: 0.42, metalness: 0.24, clipCircle: true, transparent: true, alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.venetian_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_waterline) matByName.mat_bridge_waterline.color.set(p.base);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Sculpted Vaulted Stone Arch & Spandrel Core (exact 6.0m Z span)
    const archSteps = lodSeg(14, 10);
    const vaultBevel = 0.02;
    const uMax = L.halfSnap - vaultBevel;
    const archPts = [[-uMax, 0], [-L.archHalfSpan, 0]];
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const ang = Math.PI * (1 - t);
        const u = Math.cos(ang) * L.archHalfSpan;
        const v = L.springY + Math.sin(ang) * (L.archH - L.springY);
        archPts.push([u, v]);
    }
    archPts.push([L.archHalfSpan, 0], [uMax, 0], [uMax, L.deckBotY + 0.02], [-uMax, L.deckBotY + 0.02]);

    const vaultGeo = makeBeveledExtrude(archPts, L.bridgeW - 0.16, vaultBevel, {
        axis: 'x', bevelSegments: 2, creaseDeg: 45
    });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', vaultGeo, matStone));
    animGroup.add(archVault);

    // 2. Sculpted Voussoir Arch Rings & Crown Keystones on both canal facades
    const ringThick = 0.22;
    const ringPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const ang = Math.PI * (1 - i / archSteps);
        ringPts.push([Math.cos(ang) * (L.archHalfSpan - 0.02), L.springY + Math.sin(ang) * (L.archH - L.springY - 0.01)]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const ang = Math.PI * (1 - i / archSteps);
        ringPts.push([Math.cos(ang) * (L.archHalfSpan + ringThick), L.springY + Math.sin(ang) * (L.archH - L.springY + ringThick * 0.85)]);
    }
    const archRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, 0.12, 0.016, {
        axis: 'x', bevelSegments: 2, creaseDeg: 42
    }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.36, 0.022, { segments: 2, smoothness: smoothVal, taper: 1.18 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = markNamedPart(makeMesh(`bridge_arch_ring_${tag}`, archRingGeo, matTrim));
        ring.position.set(sgn * (L.bridgeW * 0.5 - 0.06), 0, 0);
        animGroup.add(ring);

        const keystone = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
        keystone.position.set(sgn * (L.bridgeW * 0.5 - 0.02), L.archH + 0.12, 0);
        animGroup.add(keystone);
    }
    archRingGeo.dispose();
    keystoneGeo.dispose();

    // 3. Waterline Abutment Footings & Cutwater Buttresses (grounded firmly at y = 0)
    const abutLen = L.halfSnap - L.archHalfSpan;
    const abutCenterZ = L.archHalfSpan + abutLen * 0.5;
    const waterlineGeo = makeRoundedBox(L.bridgeW + 0.08, 0.30, abutLen - 0.02, 0.02, { segments: 1, smoothness: smoothVal });
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.deckBotY - 0.06, 0.52, 0.024, { segments: 2, smoothness: smoothVal, taper: 0.84 }));

    const abutGroupEntry = makeGroup('bridge_abutment_entry');
    const abutGroupExit = makeGroup('bridge_abutment_exit');
    animGroup.add(abutGroupEntry, abutGroupExit);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        const host = zSgn < 0 ? abutGroupEntry : abutGroupExit;
        const wl = markNamedPart(makeMesh(`bridge_waterline_${zTag}`, waterlineGeo, matWaterline));
        wl.position.set(0, 0.15, zSgn * abutCenterZ);
        host.add(wl);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const but = makeMesh(`bridge_buttress_${zTag}_${xTag}`, buttressGeo, matTrim);
            but.position.set(xSgn * (L.bridgeW * 0.5 + 0.02), (L.deckBotY - 0.06) * 0.5, zSgn * (L.archHalfSpan + 0.34));
            host.add(but);
        }
    }
    waterlineGeo.dispose();
    buttressGeo.dispose();

    // 4. Roadway Deck, Cobblestone Paver Relief, Raised Walkways & Expansion Joints
    const deckSlab = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matCobble
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    // Solid raised cobblestone wheel-track & spine pavers (>= 0.014m raised, no polygonOffset)
    const paverSpineGeo = makeRoundedBox(0.32, 0.016, 0.72, 0.005, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const pz = -2.42 + i * 0.968;
        const paver = makeMesh(`bridge_crown_paver_${i + 1}`, paverSpineGeo, matTrim);
        paver.position.set(0, L.deckTopY + 0.008 + (rand() - 0.5) * 0.002, pz);
        paver.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(paver);
    }
    paverSpineGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.12, 0.004, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${zSgn < 0 ? 'entry' : 'exit'}`, expJointGeo, matIron));
        ej.position.set(0, L.deckTopY + 0.007, zSgn * (L.halfSnap - 0.14));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.44, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const spoutGeo = makeLatheProfile([
        [0, 0], [0.06, 0], [0.055, 0.06], [0.038, 0.24], [0.046, 0.28], [0, 0.28]
    ], lodSeg(8, 6));

    // 5. Parapet Balustrade, Lathe Balusters, Newel Piers & Canal Lanterns
    const balProfile = [
        [0, 0], [0.085, 0], [0.085, 0.06], [0.052, 0.11], [0.078, 0.24],
        [0.068, 0.36], [0.044, 0.46], [0.076, 0.52], [0.080, L.balusterH], [0, L.balusterH]
    ];
    const balusterGeo = makeLatheProfile(balProfile, lodSeg(8, 6));
    const paraBaseGeo = makeRoundedBox(0.30, L.parapetBaseH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const paraCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.parapetCapH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const endNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.96, 0.40, 0.022, { segments: 2, smoothness: smoothVal }));
    const newelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.10, 0.46, 0.018, { segments: 2, smoothness: smoothVal, taper: 0.86 }));
    const midPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 1.02, 0.48, 0.022, { segments: 2, smoothness: smoothVal }));
    const midPierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.11, 0.54, 0.018, { segments: 2, smoothness: smoothVal, taper: 0.86 }));
    const beaconStudGeo = makeRoundedBox(0.10, 0.032, 0.10, 0.008, 1, 2.5);

    const lampPostGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.095, 0.10], [0.055, 0.22], [0.042, 0.72],
        [0.072, 0.78], [0.055, 0.84], [0, 0.84]
    ], lodSeg(8, 6));
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.17, 0], [0.15, 0.04], [0.07, 0.16], [0.028, 0.22], [0.042, 0.26], [0, 0.30]
    ], lodSeg(6, 6));
    const lanternCoreGeo = makeRoundedBox(0.13, 0.22, 0.13, 0.024, 1, 2.4);
    const lanternGlassGeo = makeRoundedBox(0.19, 0.26, 0.19, 0.022, 1, 2.4);

    const parapetGroups = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pGroup = makeGroup(`bridge_parapet_assembly_${tag}`);
        animGroup.add(pGroup);
        parapetGroups[tag] = pGroup;

        const walkX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const walkway = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            makeRoundedBox(L.walkW, L.deckThick + L.walkH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matTrim
        ));
        walkway.position.set(walkX, L.deckBotY + (L.deckThick + L.walkH) * 0.5, 0);
        animGroup.add(walkway);

        const cornice = markNamedPart(makeMesh(`bridge_cornice_${tag}`, corniceGeo, matTrim));
        cornice.position.set(sgn * (L.bridgeW * 0.5 + 0.02), L.deckTopY - 0.04, 0);
        animGroup.add(cornice);

        const drain = markNamedPart(makeMesh(`bridge_scupper_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY - 0.016, sgn * 1.38);
        animGroup.add(drain);

        const spout = makeMesh(`bridge_waterspout_${tag}`, spoutGeo, matBrass);
        spout.position.set(sgn * (L.bridgeW * 0.5 - 0.02), L.deckBotY + 0.06, sgn * 1.38);
        spout.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(spout);

        const px = sgn * L.parapetX;
        const pBase = markNamedPart(makeMesh(`bridge_parapet_base_${tag}`, paraBaseGeo, matStone));
        pBase.position.set(px, L.walkTopY + L.parapetBaseH * 0.5 - 0.01, 0);
        pGroup.add(pBase);

        const pCap = markNamedPart(makeMesh(`bridge_parapet_cap_${tag}`, paraCapGeo, matTrim));
        pCap.position.set(px, L.parapetTopY - L.parapetCapH * 0.5, 0);
        pGroup.add(pCap);

        for (const zSgn of [-1, 1]) {
            const nz = zSgn * (L.halfSnap - 0.22);
            const newel = makeMesh(`bridge_newel_${tag}_${zSgn < 0 ? 'entry' : 'exit'}`, endNewelGeo, matStone);
            newel.position.set(px, L.walkTopY + 0.46, nz);
            pGroup.add(newel);

            const nCap = makeMesh(`bridge_newel_cap_${tag}_${zSgn < 0 ? 'entry' : 'exit'}`, newelCapGeo, matTrim);
            nCap.position.set(px, L.walkTopY + 0.98, nz);
            pGroup.add(nCap);

            const stud = makeMesh(`bridge_beacon_stud_${tag}_${zSgn < 0 ? 'entry' : 'exit'}`, beaconStudGeo, matGlow, false);
            stud.position.set(px - sgn * 0.14, L.walkTopY + 1.035, nz);
            pGroup.add(stud);
        }

        const midPier = markNamedPart(makeMesh(`bridge_mid_pier_${tag}`, midPierGeo, matStone));
        midPier.position.set(px, L.walkTopY + 0.49, 0);
        pGroup.add(midPier);

        const midCap = makeMesh(`bridge_mid_pier_cap_${tag}`, midPierCapGeo, matTrim);
        midCap.position.set(px, L.walkTopY + 1.045, 0);
        pGroup.add(midCap);

        mountSurfaceDecal(`bridge_crest_${tag}`, midPier, matCrest, [0.28, 0.28], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, parent: pGroup
        });

        // Sculpted stone balusters symmetrically filling both bays
        const balBaseY = L.walkTopY + L.parapetBaseH - 0.025;
        for (const baySgn of [-1, 1]) {
            const zStart = baySgn * 0.46;
            const zEnd = baySgn * 2.38;
            for (let b = 0; b < L.balustersPerBay; b++) {
                const frac = (b + 0.5) / L.balustersPerBay;
                const bz = zStart + (zEnd - zStart) * frac;
                const bal = makeMesh(`bridge_baluster_${tag}_${baySgn < 0 ? 'a' : 'b'}_${b + 1}`, balusterGeo, matTrim);
                bal.position.set(px, balBaseY, bz);
                pGroup.add(bal);
            }
        }

        // Optional Wrought-Iron & Brass Canal Lanterns on central piers
        if (L.hasLanterns) {
            const lampBaseY = L.walkTopY + 1.09;
            const post = markNamedPart(makeMesh(`bridge_lamp_post_${tag}`, lampPostGeo, matIron));
            post.position.set(px, lampBaseY - 0.015, 0);
            pGroup.add(post);

            const lanternBotY = lampBaseY + 0.81;
            const lCore = markNamedPart(makeMesh(`bridge_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(px, lanternBotY + 0.14, 0);
            pGroup.add(lCore);

            const lGlass = makeMesh(`bridge_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(px, lanternBotY + 0.14, 0);
            pGroup.add(lGlass);

            const lCap = makeMesh(`bridge_lantern_cap_${tag}`, lanternCapGeo, matBrass);
            lCap.position.set(px, lanternBotY + 0.27, 0);
            pGroup.add(lCap);

            for (const cx of [-0.10, 0.10]) {
                for (const cz of [-0.10, 0.10]) {
                    makeStrutBetween(
                        `bridge_lantern_rib_${tag}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                        [px + cx, lanternBotY, cz],
                        [px + cx * 1.12, lanternBotY + 0.28, cz * 1.12],
                        0.012, matIron, { embed: 0.012, radialSeg: 5, parent: pGroup }
                    );
                }
            }
        }
    }

    drainGeo.dispose(); corniceGeo.dispose(); spoutGeo.dispose();
    balusterGeo.dispose(); paraBaseGeo.dispose(); paraCapGeo.dispose();
    endNewelGeo.dispose(); newelCapGeo.dispose(); midPierGeo.dispose(); midPierCapGeo.dispose();
    beaconStudGeo.dispose(); lampPostGeo.dispose(); lanternCapGeo.dispose();
    lanternCoreGeo.dispose(); lanternGlassGeo.dispose();

    // 6. Asymmetric Canal Mooring Bollard on +X / +Z Abutment Footing
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.095, 0.08], [0.075, 0.34], [0.105, 0.38], [0.085, 0.44], [0, 0.46]
    ], lodSeg(8, 6));
    const bollard = markNamedPart(makeMesh('bridge_mooring_bollard', bollardGeo, matIron));
    bollard.position.set(L.bridgeW * 0.5 + 0.08, 0.28, L.halfSnap - 0.44);
    abutGroupExit.add(bollard);
    bollardGeo.dispose();

    const ringMesh = makeMesh('bridge_mooring_ring', new THREE.TorusGeometry(0.085, 0.02, 6, 10), matBrass);
    ringMesh.position.set(L.bridgeW * 0.5 + 0.08, 0.62, L.halfSnap - 0.35);
    ringMesh.rotation.x = 0.25;
    abutGroupExit.add(ringMesh);

    // 7. Standard Modular Road/Bridge Sockets & Open-Arch Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckSlab, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(abutGroupEntry, { name: 'col_abutment_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(abutGroupExit, { name: 'col_abutment_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetGroups.l, { name: 'col_parapet_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetGroups.r, { name: 'col_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}