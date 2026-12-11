// Asset: modular_glacier_ice_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Modular Glacier Ice Wall (Tiered Permafrost Dado, Sculpted Ice Shaft, Recessed Frost-Rune Alcove & Crest)

export const meta = {
    id: 'modular_glacier_ice_wall',
    name: 'Modular Glacier Ice Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ice_barrier', 'frost_beacon'],
    sceneTags: ['glacier', 'ice', 'wall', 'modular', 'arctic', 'dungeon', 'frost', 'crystal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_azure', options: ['glacier_azure', 'aurora_frost', 'obsidian_permafrost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        iceLayerRows: { type: 'integer', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        topCrestStyle: { type: 'select', group: 'structure', default: 'jagged_spires', options: ['jagged_spires', 'snow_cornice', 'runic_battlement'] },
        hasFrostLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacier Spire Wall',
            values: { colorway: 'glacier_azure', accentColor: '', wallHeight: 3.0, iceLayerRows: 4, topCrestStyle: 'jagged_spires', hasFrostLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Snow-Capped Wall',
            values: { colorway: 'glacier_azure', accentColor: '', wallHeight: 2.6, iceLayerRows: 3, topCrestStyle: 'snow_cornice', hasFrostLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Aurora Bastion',
            values: { colorway: 'aurora_frost', accentColor: '', wallHeight: 3.4, iceLayerRows: 5, topCrestStyle: 'jagged_spires', hasFrostLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Frost Citadel Night',
            values: { colorway: 'glacier_azure', accentColor: '#00E5FF', wallHeight: 3.0, iceLayerRows: 4, topCrestStyle: 'runic_battlement', hasFrostLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Permafrost Wall',
            values: { colorway: 'obsidian_permafrost', accentColor: '#69F0AE', wallHeight: 3.2, iceLayerRows: 4, topCrestStyle: 'runic_battlement', hasFrostLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_glacier_ice_arch', 'modular_glacier_ice_corner', 'modular_glacier_ice_floor', 'arctic_frost_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_azure', 'aurora_frost', 'obsidian_permafrost'], 'glacier_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const iceLayerRows = clampInt(options.iceLayerRows, 3, 5, 4);
    const topCrestStyle = pick(options.topCrestStyle, ['jagged_spires', 'snow_cornice', 'runic_battlement'], 'jagged_spires');
    const hasFrostLanterns = options.hasFrostLanterns !== undefined ? Boolean(options.hasFrostLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, iceLayerRows, topCrestStyle, hasFrostLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacier_azure: {
            ice: '#7EC4E8',
            iceTrim: '#549BC4',
            stone: '#485566',
            snow: '#EEF5FB',
            crystal: '#9EE6FF',
            iron: '#343D48',
            glow: '#00E5FF'
        },
        aurora_frost: {
            ice: '#82D1E0',
            iceTrim: '#4E9EB2',
            stone: '#445464',
            snow: '#F0F8FC',
            crystal: '#A6F2E8',
            iron: '#323C4A',
            glow: '#53F4B6'
        },
        obsidian_permafrost: {
            ice: '#5A7B96',
            iceTrim: '#3D5870',
            stone: '#303742',
            snow: '#DCE7F0',
            crystal: '#7CC7E8',
            iron: '#262C34',
            glow: '#69F0AE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.46;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const alcoveW = 0.94;
    const alcoveH = Math.min(1.42, shaftH * 0.66);
    const alcoveCenterY = dadoH + shaftH * 0.50;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoD: 0.42,
        corniceH,
        corniceD: 0.40,
        shaftH,
        pilasterX: 0.86,
        pilasterW: 0.22,
        pilasterD: 0.40,
        alcoveW,
        alcoveH,
        alcoveD: 0.12,
        alcoveRecess: 0.07,
        alcoveCenterY,
        rearBayW: 1.04,
        rearBayH: Math.min(1.36, shaftH * 0.62),
        rearBayD: 0.09,
        rearBayRecess: 0.05,
        iceLayerRows,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matIce = makeMat('mat_glacier_ice', 'primary_surface', {
        color: pal.ice, roughness: 0.34, metalness: 0.06,
        clearcoat: 0.45, clearcoatRoughness: 0.18,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matIceTrim = makeMat('mat_glacier_trim', 'secondary_trim', {
        color: pal.iceTrim, roughness: 0.42, metalness: 0.05,
        clearcoat: 0.32, clearcoatRoughness: 0.24,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_glacier_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone',
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matSnow = makeMat('mat_glacier_snow', 'secondary_trim', {
        color: pal.snow, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'stone',
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matCrystal = makeMat('mat_glacier_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false,
        aoMode: 'cool'
    });
    const matIron = makeMat('mat_glacier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matFrostCore = makeMat('mat_glacier_frost_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_glacier_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = 'rgba(20, 42, 62, 0.72)';
        ctx.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.strokeStyle = '#9EE6FF';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(w * 0.11, h * 0.09, w * 0.78, h * 0.82);

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.max(5, w * 0.022);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.18);
        ctx.lineTo(cx, h * 0.82);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const rOuter = w * 0.28;
            const rBranch = w * 0.17;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
            ctx.stroke();

            const bx = cx + Math.cos(ang) * rBranch;
            const by = cy + Math.sin(ang) * rBranch;
            for (const dAng of [-0.55, 0.55]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ang + dAng) * w * 0.09, by + Math.sin(ang + dAng) * w * 0.09);
                ctx.stroke();
            }
        }

        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.stroke();
    }, {
        width: 512,
        height: 512,
        roughness: 0.24,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glacier_ice) matByName.mat_glacier_ice.color.set(p.ice);
        if (matByName.mat_glacier_trim) matByName.mat_glacier_trim.color.set(p.iceTrim);
        if (matByName.mat_glacier_stone) matByName.mat_glacier_stone.color.set(p.stone);
        if (matByName.mat_glacier_snow) matByName.mat_glacier_snow.color.set(p.snow);
        if (matByName.mat_glacier_crystal) matByName.mat_glacier_crystal.color.set(p.crystal);
        if (matByName.mat_glacier_iron) matByName.mat_glacier_iron.color.set(p.iron);
        if (matByName.mat_glacier_frost_core) {
            matByName.mat_glacier_frost_core.color.set(g);
            setDayEmissive(matByName.mat_glacier_frost_core, g, 0.35);
            setNightEmissive(matByName.mat_glacier_frost_core, g, 1.55);
        }
        if (matByName.mat_glacier_rune_decal) {
            setDayEmissive(matByName.mat_glacier_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_glacier_rune_decal, g, 0.95);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Wall Structure (Flat X Mating Faces) ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matStone));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const shaftMesh = markNamedPart(makeMesh('wall_ice_core', shaftGeo, matIce));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_beam', corniceGeo, matIceTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // ---- 2. Twin Glacier Buttress Pilasters (Strictly Inset |x| <= 0.97m) ----
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.04, L.pilasterD, 0.018, 2, L.smoothness));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.14, L.dadoD + 0.04, 0.014, 1, L.smoothness));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.12, L.corniceD + 0.04, 0.014, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matIceTrim));
        pilaster.position.set(px, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pilaster);

        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilasterBaseGeo, matStone);
        pBase.position.set(px, L.dadoH + 0.07, 0);
        animGroup.add(pBase);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matIceTrim);
        pCap.position.set(px, L.wallH - L.corniceH - 0.06, 0);
        animGroup.add(pCap);
    }
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    pilasterCapGeo.dispose();

    // ---- 3. Front Recessed Frost-Rune Alcove & Rear Structural Bay ----
    const frontAlcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, L.alcoveRecess, 0.012, { face: '+z' });
    const frontAlcove = markNamedPart(makeMesh('wall_front_alcove', frontAlcoveGeo, matIceTrim));
    frontAlcove.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.045);
    animGroup.add(frontAlcove);
    frontAlcoveGeo.dispose();

    mountSurfaceDecal('wall_rune_decal', frontAlcove, matRuneDecal, [L.alcoveW - 0.22, L.alcoveH - 0.24], {
        face: '+z',
        insideRecess: true,
        recessDepth: L.alcoveRecess,
        surfaceOffset: 0.0045
    });

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[-0.13, 0.12], [0.13, 0.12], [0.085, -0.10], [-0.085, -0.10]], 0.14, 0.012, { axis: 'z', cornerRadius: 0.012 })
    );
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matIce));
    keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.03, L.wallD * 0.5 + 0.05);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const alcoveSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.12, 0.08, 0.15, 0.012, 1, L.smoothness));
    const alcoveSill = makeMesh('wall_alcove_sill', alcoveSillGeo, matSnow);
    alcoveSill.position.set(0, L.alcoveCenterY - L.alcoveH * 0.5 - 0.03, L.wallD * 0.5 + 0.055);
    animGroup.add(alcoveSill);
    alcoveSillGeo.dispose();

    const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.08, L.rearBayRecess, 0.010, { face: '-z' });
    const rearBay = markNamedPart(makeMesh('wall_rear_alcove', rearBayGeo, matStone));
    rearBay.position.set(0, L.alcoveCenterY, -(L.wallD * 0.5 + 0.035));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const rearZ = -(L.wallD * 0.5 + 0.055);
    const braceTopY = L.alcoveCenterY + L.rearBayH * 0.42;
    const braceBotY = L.alcoveCenterY - L.rearBayH * 0.42;
    makeStrutBetween('wall_rear_brace_1', [-0.42, braceBotY, rearZ], [0.42, braceTopY, rearZ], 0.024, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('wall_rear_brace_2', [0.42, braceBotY, rearZ - 0.014], [-0.42, braceTopY, rearZ - 0.014], 0.022, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });

    // ---- 4. Sculpted Glacier Ashlar Relief Strata (Front & Back Anti-Tiling Rhythm) ----
    const rowStepY = L.shaftH / (L.iceLayerRows + 0.4);
    for (let r = 0; r < L.iceLayerRows; r++) {
        const ry = L.dadoH + 0.22 + r * rowStepY;
        const sideSgn = r % 2 === 0 ? -1 : 1;
        const bxFront = sideSgn * (0.58 + (rand() - 0.5) * 0.08);
        const bw = 0.24 + rand() * 0.08;
        const bh = 0.13 + rand() * 0.04;
        const bd = 0.036;

        const blockFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, bd, 0.010, 1, L.smoothness));
        const blockFront = makeMesh(`glacier_ashlar_f_${r + 1}`, blockFrontGeo, r % 2 === 0 ? matIce : matIceTrim);
        blockFront.position.set(bxFront, ry, L.wallD * 0.5 + 0.008);
        blockFront.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(blockFront);
        blockFrontGeo.dispose();

        const blockBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw * 0.92, bh * 0.95, bd, 0.010, 1, L.smoothness));
        const blockBack = makeMesh(`glacier_ashlar_b_${r + 1}`, blockBackGeo, r % 2 === 0 ? matIceTrim : matStone);
        blockBack.position.set(-bxFront * 0.96, ry, -(L.wallD * 0.5 + 0.008));
        blockBack.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(blockBack);
        blockBackGeo.dispose();
    }

    // ---- 5. Iron Clamp Plates & Chunky Rivets + Base Snow Drifts ----
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.075, 0.028, 0.008, 1, 2.6));
    const rBolt = 0.014;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.020, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const clampPlate = makeMesh(`iron_clamp_${tag}_${zTag}`, clampGeo, matIron);
            clampPlate.position.set(sgn * L.pilasterX, L.dadoH + 0.01, zSgn * (L.dadoD * 0.5 + 0.016));
            animGroup.add(clampPlate);

            for (const bxOff of [-0.055, 0.055]) {
                const bolt = makeMesh(`iron_bolt_${tag}_${zTag}_${bxOff > 0 ? 1 : 2}`, boltGeo, matIron);
                bolt.position.set(sgn * L.pilasterX + bxOff, L.dadoH + 0.01, zSgn * (L.dadoD * 0.5 + 0.028));
                animGroup.add(bolt);
            }
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const driftPositions = [
        [-0.58, 0.06, L.dadoD * 0.5 + 0.04, 0.34, 0.14, 0.16],
        [0.48, 0.05, L.dadoD * 0.5 + 0.03, 0.38, 0.12, 0.15],
        [-0.44, 0.05, -(L.dadoD * 0.5 + 0.03), 0.36, 0.12, 0.15],
        [0.56, 0.06, -(L.dadoD * 0.5 + 0.04), 0.32, 0.13, 0.15]
    ];
    for (let i = 0; i < driftPositions.length; i++) {
        const [dx, dy, dz, sx, sy, sz] = driftPositions[i];
        const driftGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 17 });
        const drift = makeMesh(`snow_drift_base_${i + 1}`, driftGeo, matSnow);
        drift.position.set(dx, dy, dz);
        animGroup.add(drift);
        driftGeo.dispose();
    }

    // ---- 6. Hanging Faceted Icicle Clusters along Cornice Eaves ----
    const icicleSpecs = [
        [-0.64, L.corniceD * 0.5 - 0.03, 0.24, 0.034],
        [-0.28, L.corniceD * 0.5 - 0.03, 0.18, 0.026],
        [0.34, L.corniceD * 0.5 - 0.03, 0.26, 0.036],
        [0.66, L.corniceD * 0.5 - 0.03, 0.19, 0.028],
        [-0.52, -(L.corniceD * 0.5 - 0.03), 0.21, 0.030],
        [0.48, -(L.corniceD * 0.5 - 0.03), 0.22, 0.032]
    ];
    for (let i = 0; i < icicleSpecs.length; i++) {
        const [ix, iz, ilen, rIcicle] = icicleSpecs[i];
        const icicleGeo = makeFaceted(new THREE.ConeGeometry(rIcicle, ilen, 5));
        icicleGeo.rotateX(Math.PI);
        const icicle = makeMesh(`cornice_icicle_${i + 1}`, icicleGeo, matCrystal, false);
        icicle.position.set(ix, L.wallH - L.corniceH - ilen * 0.5 + 0.02, iz);
        animGroup.add(icicle);
        icicleGeo.dispose();
    }

    // ---- 7. Structural Top Crest (Driven by `topCrestStyle` Knob, Strictly Inside |x| <= 0.94m) ----
    if (topCrestStyle === 'jagged_spires') {
        const spireSpecs = [
            [-0.72, 0.44, 0.13, 0.04, 0.08],
            [-0.32, 0.58, 0.15, -0.03, -0.05],
            [0.04, 0.68, 0.17, 0.02, 0.04],
            [0.40, 0.52, 0.14, 0.04, -0.07],
            [0.74, 0.40, 0.12, -0.03, 0.06]
        ];
        for (let i = 0; i < spireSpecs.length; i++) {
            const [sx, sh, rSpire, sz, tiltZ] = spireSpecs[i];
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rSpire, sh, 6)));
            const spire = markNamedPart(makeMesh(`glacier_spire_${i + 1}`, spireGeo, i % 2 === 0 ? matCrystal : matIce, i % 2 !== 0));
            spire.position.set(sx, L.wallH + sh * 0.5 - 0.04, sz);
            spire.rotation.z = tiltZ;
            animGroup.add(spire);
            spireGeo.dispose();
        }
        for (const sx of [-0.52, 0.18, 0.62]) {
            const capDriftGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.1, scaleX: 0.28, scaleY: 0.09, scaleZ: 0.17, seed: 73 + Math.round(sx * 10) });
            const capDrift = makeMesh(`crest_snow_pad_${sx > 0 ? Math.round(sx * 10) : 'l'}`, capDriftGeo, matSnow);
            capDrift.position.set(sx, L.wallH + 0.03, 0);
            animGroup.add(capDrift);
            capDriftGeo.dispose();
        }
    } else if (topCrestStyle === 'snow_cornice') {
        const snowRidgeGeo = makeRoundedBox(1.88, 0.16, L.corniceD + 0.06, 0.055, 2, 2.2);
        const snowRidge = markNamedPart(makeMesh('crest_snow_ridge', snowRidgeGeo, matSnow));
        snowRidge.position.set(0, L.wallH + 0.06, 0);
        animGroup.add(snowRidge);
        snowRidgeGeo.dispose();

        for (const [idx, mx, sx, sy] of [[1, -0.58, 0.34, 0.13], [2, 0.0, 0.42, 0.15], [3, 0.58, 0.34, 0.12]]) {
            const moundGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.15, freq: 2.0, scaleX: sx, scaleY: sy, scaleZ: 0.21, seed: 101 + idx * 13 });
            const mound = makeMesh(`crest_snow_mound_${idx}`, moundGeo, matSnow);
            mound.position.set(mx, L.wallH + 0.11, 0.01);
            animGroup.add(mound);
            moundGeo.dispose();
        }
    } else {
        const merlonPts = [[-0.22, 0], [0.22, 0], [0.18, 0.36], [-0.18, 0.36]];
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(merlonPts, L.corniceD - 0.04, 0.016, { axis: 'z', cornerRadius: 0.014 }));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.06, L.corniceD, 0.012, 1, 2.6));
        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));

        for (const [idx, mx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const merlon = markNamedPart(makeMesh(`crest_merlon_${idx}`, merlonGeo, matIce));
            merlon.position.set(mx, L.wallH - 0.02, 0);
            animGroup.add(merlon);

            const cap = makeMesh(`crest_merlon_cap_${idx}`, merlonCapGeo, matIron);
            cap.position.set(mx, L.wallH + 0.35, 0);
            animGroup.add(cap);

            const pip = makeMesh(`crest_rune_pip_${idx}`, pipGeo, matFrostCore, false);
            pip.position.set(mx, L.wallH + 0.18, (L.corniceD - 0.04) * 0.5 + 0.015);
            animGroup.add(pip);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
        pipGeo.dispose();
    }

    // ---- 8. Optional Frost Lantern Sconces & Crystal Shards (`hasFrostLanterns`) ----
    if (hasFrostLanterns) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.010, 1, 2.6));
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.062, 0.055], [0.018, 0.095], [0, 0.105]], 6);
        const lanternBaseGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.072, 0.045], [0.078, 0.065], [0, 0.065]], 6);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.046, 0.26, 5)));

        const lanternY = L.alcoveCenterY + 0.18;
        const mountZ = L.pilasterD * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.pilasterX;

            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(lx, lanternY, mountZ + 0.008);
            animGroup.add(plate);

            makeStrutBetween(`lantern_arm_top_${tag}`, [lx, lanternY + 0.06, mountZ + 0.01], [lx, lanternY + 0.06, mountZ + 0.17], 0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lantern_arm_brace_${tag}`, [lx, lanternY - 0.08, mountZ + 0.01], [lx, lanternY + 0.05, mountZ + 0.14], 0.012, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup });

            const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
            cap.position.set(lx, lanternY + 0.04, mountZ + 0.16);
            animGroup.add(cap);

            const base = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
            base.position.set(lx, lanternY - 0.15, mountZ + 0.16);
            animGroup.add(base);

            const core = markNamedPart(makeMesh(`lantern_frost_core_${tag}`, coreGeo, matFrostCore, false));
            core.position.set(lx, lanternY - 0.02, mountZ + 0.16);
            animGroup.add(core);

            const shard = makeMesh(`alcove_crystal_shard_${tag}`, shardGeo, matCrystal, false);
            shard.position.set(sgn * (L.alcoveW * 0.5 + 0.06), L.alcoveCenterY - L.alcoveH * 0.36, L.wallD * 0.5 + 0.06);
            shard.rotation.z = -sgn * 0.28;
            shard.rotation.x = 0.18;
            animGroup.add(shard);
        }

        backplateGeo.dispose();
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
        coreGeo.dispose();
        shardGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Physics Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.11], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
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