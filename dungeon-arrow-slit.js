// Asset: dungeon_arrow_slit | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m Modular Dungeon Arrow Slit Wall with Splayed Embrasure & Hinged Iron-Bound Shutter
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid-Locked 2.000m

export const meta = {
    id: 'dungeon_arrow_slit',
    name: 'Dungeon Arrow Slit Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arrow_slit_loophole', 'openable_shutter', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'modular', 'arrow_slit', 'embrasure', 'fortification', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slitStyle: { type: 'select', group: 'structure', default: 'cruciform', options: ['cruciform', 'vertical_oilette', 'barred_loophole'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['flat_cornice', 'crenellated', 'iron_spikes'] },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cruciform Battlement Slit', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, slitStyle: 'cruciform', topTrimStyle: 'crenellated', openAmount: 0.4, nightMode: false } },
        compact_min: { label: 'Low Bare Oilette Wall', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, slitStyle: 'vertical_oilette', topTrimStyle: 'flat_cornice', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Barred Keep Wall', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, slitStyle: 'barred_loophole', topTrimStyle: 'iron_spikes', openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Torchlit Watch Night', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, slitStyle: 'vertical_oilette', topTrimStyle: 'crenellated', openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Mossy Spiked Cruciform', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, slitStyle: 'cruciform', topTrimStyle: 'iron_spikes', openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['dungeon_wall_corner', 'dungeon_portcullis_gate', 'dungeon_wall_brazier', 'dungeon_archer_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slitStyle = pick(options.slitStyle, ['cruciform', 'vertical_oilette', 'barred_loophole'], 'cruciform');
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'crenellated', 'iron_spikes'], 'crenellated');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slitStyle, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6C7582', trim: '#4D5563', ashlar: '#5D6573', wood: '#5E3D24', iron: '#333A44', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#3D262B' },
        sandstone_keep: { stone: '#C2A67C', trim: '#8F7653', ashlar: '#B09268', wood: '#6E4726', iron: '#3B4048', brass: '#D8A94E', flame: '#FF9E2C', crestBg: '#5C2C24' },
        mossy_ruin: { stone: '#5E6E64', trim: '#424F47', ashlar: '#506056', wood: '#4D3828', iron: '#2E343B', brass: '#BFA054', flame: '#3FB950', crestBg: '#274435' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const crownH = topTrimStyle === 'flat_cornice' ? 0.06 : 0.28;
    const corniceH = 0.20;
    const shaftTopY = wallHeight - crownH - corniceH;
    const sillY = clamp(0.96 + (wallHeight - 3.0) * 0.25, 0.86, 1.06, 0.96);
    const slitH = clamp(shaftTopY - sillY - 0.34, 0.92, 1.38, 1.18);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.46,
        corniceH,
        crownH,
        shaftTopY,
        sillY,
        slitH,
        lintelY: sillY + slitH,
        bayW: 0.88,
        slitW: 0.14,
        crossH: 0.12,
        crossW: 0.46,
        rOilette: 0.075,
        rBar: 0.014,
        rRing: 0.044
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matStone = makeMat('mat_slit_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_slit_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.03,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matAshlar = makeMat('mat_slit_ashlar', 'stone_mineral', {
        color: pal.ashlar, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_slit_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_slit_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_slit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_slit_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matWardDecal = makeCanvasDecal('mat_slit_ward_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E6D6B8';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.25);
        ctx.lineTo(cx, cy + h * 0.25);
        ctx.moveTo(cx - w * 0.16, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.16, cy - h * 0.04);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.31);
        ctx.lineTo(cx - w * 0.06, cy - h * 0.21);
        ctx.lineTo(cx + w * 0.06, cy - h * 0.21);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6D6B8';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('WARD IV', cx, cy + h * 0.35, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_slit_stone) matByName.mat_slit_stone.color.set(p.stone);
        if (matByName.mat_slit_trim) matByName.mat_slit_trim.color.set(p.trim);
        if (matByName.mat_slit_ashlar) matByName.mat_slit_ashlar.color.set(p.ashlar);
        if (matByName.mat_slit_wood) matByName.mat_slit_wood.color.set(p.wood);
        if (matByName.mat_slit_iron) matByName.mat_slit_iron.color.set(p.iron);
        if (matByName.mat_slit_brass) matByName.mat_slit_brass.color.set(p.brass);
        if (matByName.mat_slit_flame) {
            matByName.mat_slit_flame.color.set(f);
            setDayEmissive(matByName.mat_slit_flame, f, 0.35);
            setNightEmissive(matByName.mat_slit_flame, f, 1.6);
        }
    });

    // Tier 1: Seamless 2.000m Dado Base & Breastwork
    const baseSlab = markNamedPart(makeMesh('wall_dado_base', makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    baseSlab.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(baseSlab);

    const dadoMolding = makeMesh('wall_dado_molding', makeRoundedBox(L.wallW - 0.008, 0.068, L.wallD + 0.056, 0.012, 1, smooth), matTrim);
    dadoMolding.position.set(0, L.dadoH + 0.016, 0);
    animGroup.add(dadoMolding);

    const lowerWallH = L.sillY - L.dadoH;
    const lowerWall = markNamedPart(makeMesh('wall_lower_breastwork', makeRoundedBox(L.wallW, lowerWallH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    lowerWall.position.set(0, L.dadoH + lowerWallH * 0.5, 0);
    animGroup.add(lowerWall);

    // Tier 2: Flanking Outer Piers & Upper Lintel Course
    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.slitH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.sillY + L.slitH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperWallH = L.shaftTopY - L.lintelY;
    const upperWall = markNamedPart(makeMesh('wall_upper_lintel', makeRoundedBox(L.wallW, upperWallH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    upperWall.position.set(0, L.lintelY + upperWallH * 0.5, 0);
    animGroup.add(upperWall);

    // Front Arrow Slit Jambs & Cruciform / Oilette Framing
    const frontFaceZ = L.wallD * 0.5;
    const jambDepth = 0.14;
    const jambZ = frontFaceZ - jambDepth * 0.5 - 0.012;
    const jambInnerX = L.slitW * 0.5;
    const jambOuterX = L.bayW * 0.5 + 0.016;
    const jambW = jambOuterX - jambInnerX;
    const crossCenterY = L.sillY + L.slitH * 0.56;

    if (slitStyle === 'cruciform') {
        const botH = (crossCenterY - L.crossH * 0.5) - L.sillY;
        const topH = L.lintelY - (crossCenterY + L.crossH * 0.5);
        const crossOuterX = L.crossW * 0.5;
        const sideWingW = jambOuterX - crossOuterX;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const botJamb = makeMesh(`slit_jamb_bot_${tag}`, makeRoundedBox(jambW, botH - 0.008, jambDepth, 0.010, 1, smooth), matStone);
            botJamb.position.set(sgn * (jambInnerX + jambW * 0.5), L.sillY + botH * 0.5, jambZ);
            animGroup.add(botJamb);

            const topJamb = makeMesh(`slit_jamb_top_${tag}`, makeRoundedBox(jambW, topH - 0.008, jambDepth, 0.010, 1, smooth), matStone);
            topJamb.position.set(sgn * (jambInnerX + jambW * 0.5), L.lintelY - topH * 0.5, jambZ);
            animGroup.add(topJamb);

            const wingBlock = makeMesh(`slit_cross_wing_${tag}`, makeRoundedBox(sideWingW, L.crossH + 0.016, jambDepth - 0.008, 0.008, 1, smooth), matStone);
            wingBlock.position.set(sgn * (crossOuterX + sideWingW * 0.5), crossCenterY, jambZ);
            animGroup.add(wingBlock);

            const armRing = makeMesh(`slit_oilette_arm_${tag}`, new THREE.TorusGeometry(L.rOilette * 0.72, 0.018, 6, 12), matTrim);
            armRing.position.set(sgn * crossOuterX, crossCenterY, frontFaceZ - 0.008);
            animGroup.add(armRing);
        }
    } else {
        const fullJambGeo = makeRoundedBox(jambW, L.slitH - 0.010, jambDepth, 0.010, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const jamb = makeMesh(`slit_jamb_${tag}`, fullJambGeo, matStone);
            jamb.position.set(sgn * (jambInnerX + jambW * 0.5), L.sillY + L.slitH * 0.5, jambZ);
            animGroup.add(jamb);
        }
        fullJambGeo.dispose();

        if (slitStyle === 'vertical_oilette') {
            const botOilette = markNamedPart(makeMesh('slit_oilette_bot', new THREE.TorusGeometry(L.rOilette, 0.024, 7, 14), matTrim));
            botOilette.position.set(0, L.sillY + 0.09, frontFaceZ - 0.004);
            animGroup.add(botOilette);

            const topOilette = makeMesh('slit_oilette_top', new THREE.TorusGeometry(L.rOilette * 0.86, 0.022, 7, 14), matTrim);
            topOilette.position.set(0, L.lintelY - 0.09, frontFaceZ - 0.004);
            animGroup.add(topOilette);
        } else {
            const barCollar = markNamedPart(makeMesh('slit_iron_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.10, L.slitH + 0.06, 0.036, 0.008, 1, 2.6)), matIron));
            barCollar.position.set(0, L.sillY + L.slitH * 0.5, frontFaceZ - 0.004);
            const vBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.slitH + 0.02, 8);
            const vBar = markNamedPart(makeMesh('slit_iron_vbar', vBarGeo, matIron));
            vBar.position.set(0, L.sillY + L.slitH * 0.5, frontFaceZ - 0.022);
            animGroup.add(vBar);
            vBarGeo.dispose();
            barCollar.geometry.dispose();

            const hBarGeo = new THREE.CylinderGeometry(L.rBar * 0.9, L.rBar * 0.9, L.slitW + 0.08, 8);
            hBarGeo.rotateZ(Math.PI * 0.5);
            for (const [bi, frac] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
                const hb = makeMesh(`slit_iron_hbar_${bi}`, hBarGeo, matIron);
                hb.position.set(0, L.sillY + L.slitH * frac, frontFaceZ - 0.022);
                animGroup.add(hb);
            }
            hBarGeo.dispose();

            const frameStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.slitH + 0.04, 0.044, 0.006, 1, 2.6));
            for (const sgn of [-1, 1]) {
                const stile = makeMesh(`slit_iron_stile_${sgn > 0 ? 'l' : 'r'}`, frameStileGeo, matIron);
                stile.position.set(sgn * (L.slitW * 0.5 + 0.022), L.sillY + L.slitH * 0.5, frontFaceZ + 0.008);
                animGroup.add(stile);
            }
            frameStileGeo.dispose();
        }
    }

    // Interior Splayed Embrasure Cheeks (Connects Front Slit to Wide Archer Bay)
    const splayDx = L.bayW * 0.5 - jambInnerX - 0.02;
    const splayDz = L.wallD - jambDepth - 0.04;
    const splayLen = Math.hypot(splayDx, splayDz) + 0.04;
    const splayYaw = Math.atan2(splayDx, splayDz);
    const splayGeo = makeRoundedBox(0.068, L.slitH - 0.016, splayLen, 0.010, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`embrasure_splay_${tag}`, splayGeo, matTrim));
        cheek.position.set(sgn * (jambInnerX + splayDx * 0.5 + 0.022), L.sillY + L.slitH * 0.5, -0.045);
        cheek.rotation.y = -sgn * splayYaw;
        animGroup.add(cheek);
    }
    splayGeo.dispose();

    // Sculpted Front Sill, Keystone Lintel & Chamfered Quoins
    const frontSill = markNamedPart(makeMesh('slit_sill_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.72, 0.095, 0.14, 0.014, 1, smooth)), matTrim));
    frontSill.position.set(0, L.sillY - 0.02, frontFaceZ + 0.032);
    frontSill.rotation.x = 0.12;
    animGroup.add(frontSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.14], [0.12, 0.14], [0.08, -0.11], [-0.08, -0.11]],
        0.11, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('slit_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.lintelY + 0.06, frontFaceZ + 0.018);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const lintelBeam = makeMesh('slit_lintel_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.86, 0.12, 0.075, 0.012, 1, smooth)), matTrim);
    lintelBeam.position.set(0, L.lintelY + 0.04, frontFaceZ + 0.014);
    animGroup.add(lintelBeam);

    const quoinGeo = makeRoundedBox(0.11, 0.17, 0.032, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [qi, qf] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
            const quoin = makeMesh(`slit_quoin_${tag}_${qi}`, quoinGeo, matAshlar);
            quoin.position.set(sgn * (L.bayW * 0.44), L.sillY + L.slitH * qf, frontFaceZ + 0.012);
            animGroup.add(quoin);
        }
    }
    quoinGeo.dispose();

    // Tier 3: Cornice, Corbels & Top Trim Silhouette
    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.shaftTopY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045, 0.08], [0.045, 0.08], [0.035, -0.09], [-0.035, -0.09]],
        0.09, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    for (const [ci, cx] of [[1, -0.76], [2, -0.30], [3, 0.30], [4, 0.76]]) {
        const corbel = makeMesh(`cornice_corbel_f_${ci}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.shaftTopY - 0.06, frontFaceZ + 0.025);
        animGroup.add(corbel);
    }
    for (const [ci, cx] of [[1, -0.68], [2, 0.68]]) {
        const corbelB = makeMesh(`cornice_corbel_b_${ci}`, corbelGeo, matTrim);
        corbelB.position.set(cx, L.shaftTopY - 0.06, -frontFaceZ - 0.025);
        animGroup.add(corbelB);
    }
    corbelGeo.dispose();

    const crownBaseY = L.shaftTopY + L.corniceH;
    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, L.crownH - 0.03, L.wallD + 0.02, 0.014, 1, smooth));
        const capGeo = makeRoundedBox(0.68, 0.05, L.wallD + 0.06, 0.010, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const merlon = markNamedPart(makeMesh(`wall_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(sgn * 0.52, crownBaseY + (L.crownH - 0.03) * 0.5, 0);
            animGroup.add(merlon);
            const cap = makeMesh(`wall_merlon_cap_${tag}`, capGeo, matTrim);
            cap.position.set(sgn * 0.52, L.wallH - 0.025, 0);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'iron_spikes') {
        const coping = markNamedPart(makeMesh('wall_coping_beam', makeRoundedBox(L.wallW - 0.012, 0.075, L.wallD + 0.02, 0.010, 1, smooth), matTrim));
        coping.position.set(0, crownBaseY + 0.038, 0);
        animGroup.add(coping);

        const rail = markNamedPart(makeMesh('wall_spike_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.80, 0.042, 0.056, 0.008, 1, 2.6)), matIron));
        rail.position.set(0, crownBaseY + 0.095, 0.06);
        animGroup.add(rail);

        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.028, L.crownH - 0.08, 4));
        for (let i = 0; i < 7; i++) {
            const sx = -0.84 + i * 0.28;
            const spike = makeMesh(`wall_iron_spike_${i + 1}`, spikeGeo, matIron);
            spike.position.set(sx, crownBaseY + 0.11 + (L.crownH - 0.08) * 0.5, 0.06);
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    } else {
        const flatCap = markNamedPart(makeMesh('wall_flat_coping', makeRoundedBox(L.wallW - 0.008, L.crownH, L.wallD + 0.032, 0.010, 1, smooth), matAshlar));
        flatCap.position.set(0, crownBaseY + L.crownH * 0.5, 0);
        animGroup.add(flatCap);
    }

    // Deterministic Chiseled Ashlar Relief Stones (Inboard of x = ±0.84m)
    const ashlarSpecs = [
        [-0.74, 0.72, frontFaceZ + 0.008, 0.24, 0.13],
        [0.72, 1.18, frontFaceZ + 0.008, 0.22, 0.14],
        [-0.72, 2.18, frontFaceZ + 0.008, 0.26, 0.13],
        [0.68, 0.68, -frontFaceZ - 0.008, 0.24, 0.13],
        [-0.70, 1.88, -frontFaceZ - 0.008, 0.22, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.008, 1, smooth), matAshlar);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // Hero Asymmetric Front Accents: Left Iron Torch Sconce + Right Heraldic Ward Shield Plaque
    const sconceX = 0.72;
    const sconceY = clamp(L.sillY + L.slitH * 0.64, 1.56, 1.98, 1.72);
    const sconcePlate = markNamedPart(makeMesh('sconce_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.18, 0.028, 0.008, 1, 2.6)), matIron));
    sconcePlate.position.set(sconceX, sconceY, frontFaceZ + 0.012);
    animGroup.add(sconcePlate);

    const sconceArm = makeMesh('sconce_arm', makeRoundedBox(0.036, 0.036, 0.13, 0.006, 1, 2.6), matIron);
    sconceArm.position.set(sconceX, sconceY - 0.02, frontFaceZ + 0.072);
    animGroup.add(sconceArm);

    const sconceCup = makeMesh('sconce_cup', new THREE.CylinderGeometry(0.056, 0.034, 0.085, 8), matIron);
    sconceCup.position.set(sconceX, sconceY + 0.022, frontFaceZ + 0.125);
    animGroup.add(sconceCup);

    const sconceFlame = markNamedPart(makeMesh('sconce_flame', makeFaceted(new THREE.OctahedronGeometry(0.052, 0)), matFlame, false));
    sconceFlame.position.set(sconceX, sconceY + 0.105, frontFaceZ + 0.125);
    animGroup.add(sconceFlame);

    const plaqueBase = markNamedPart(makeMesh('wall_ward_plaque', new THREE.CylinderGeometry(0.135, 0.145, 0.032, 16), matBrass));
    plaqueBase.rotation.x = Math.PI * 0.5;
    plaqueBase.position.set(-0.72, sconceY - 0.08, frontFaceZ + 0.014);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('wall_ward_decal', plaqueBase, matWardDecal, [0.24, 0.24], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Interior (-Z) Archer's Shelf & Hinged Iron-Bound Oak Embrasure Shutter
    const backFaceZ = -L.wallD * 0.5;
    const archerShelf = markNamedPart(makeMesh('embrasure_archer_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.08, 0.078, 0.16, 0.012, 1, smooth)), matTrim));
    archerShelf.position.set(0, L.sillY - 0.015, backFaceZ - 0.035);
    animGroup.add(archerShelf);

    const latchHook = makeMesh('shutter_latch_catch', makeRoundedBox(0.042, 0.11, 0.048, 0.008, 1, 2.6), matIron);
    latchHook.position.set(L.bayW * 0.5 + 0.035, L.sillY + L.slitH * 0.5, backFaceZ - 0.022);
    animGroup.add(latchHook);

    const shutterPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.02, L.sillY + 0.03, backFaceZ - 0.022], {
        role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [0, openAmount * 1.65, 0] });

    const leafW = L.bayW - 0.04;
    const leafH = L.slitH - 0.06;
    const shutterLeaf = markNamedPart(makeMesh('embrasure_shutter_leaf', makeRoundedBox(leafW, leafH, 0.056, 0.010, 2, 2.5), matWood));
    shutterLeaf.position.set(leafW * 0.5, leafH * 0.5, -0.022);
    shutterOff.add(shutterLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.064, 0.072, 0.008, 1, 2.7));
    for (const [si, frac] of [[1, 0.22], [2, 0.78]]) {
        const strap = makeMesh(`shutter_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(leafW * 0.5, leafH * frac, -0.022);
        shutterOff.add(strap);
    }
    strapGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.12, 8);
    for (const [hi, frac] of [[1, 0.22], [2, 0.78]]) {
        const pin = makeMesh(`shutter_hinge_pin_${hi}`, hingePinGeo, matIron);
        pin.position.set(0.01, leafH * frac, -0.022);
        shutterOff.add(pin);
    }
    hingePinGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(L.rRing, 0.010, 6, 12);
    const pullRing = makeMesh('shutter_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(leafW * 0.84, leafH * 0.5, -0.058);
    shutterOff.add(pullRing);
    pullRingGeo.dispose();

    // Standard Modular Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [sconceX, sconceY, frontFaceZ + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.sillY + 0.04, -0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}