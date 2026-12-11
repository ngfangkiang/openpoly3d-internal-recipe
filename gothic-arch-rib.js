// Asset: gothic_arch_rib | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic ribbed vault arch with clustered colonnettes, pointed lancet rib,
// carved spandrel tracery, diagonal vault springers, and wrought-iron brazier sconces.

export const meta = {
    id: 'gothic_arch_rib',
    name: 'Gothic Arch Rib',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vault_rib_support', 'walkthrough_arch'],
    sceneTags: ['gothic', 'arch', 'rib', 'cathedral', 'dungeon', 'modular', 'vault'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_crypt', 'weathered_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        ribDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.54, step: 0.04 },
        hasTracerySpandrels: { type: 'boolean', group: 'structure', default: true },
        hasIronBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Ribbed Arch',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.2, ribDepth: 0.42, hasTracerySpandrels: true, hasIronBrazierSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Lancet',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.8, ribDepth: 0.34, hasTracerySpandrels: false, hasIronBrazierSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Soaring Sandstone Vault',
            values: { colorway: 'weathered_sandstone', accentColor: '', wallHeight: 3.8, ribDepth: 0.54, hasTracerySpandrels: true, hasIronBrazierSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.2, ribDepth: 0.46, hasTracerySpandrels: true, hasIronBrazierSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Tracery Span',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.4, ribDepth: 0.42, hasTracerySpandrels: true, hasIronBrazierSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_ribbed_vault_ceiling', 'gothic_lancet_window_wall', 'gothic_clustered_pillar', 'wrought_iron_cathedral_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_crypt', 'weathered_sandstone'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.8, 3.2);
    const ribDepth = clamp(options.ribDepth, 0.34, 0.54, 0.42);
    const hasTracerySpandrels = options.hasTracerySpandrels !== undefined ? Boolean(options.hasTracerySpandrels) : true;
    const hasIronBrazierSconces = options.hasIronBrazierSconces !== undefined ? Boolean(options.hasIronBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ribDepth, hasTracerySpandrels, hasIronBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_limestone: { stone: '#8B8F96', trim: '#6D727C', rib: '#A2A6AE', iron: '#353B45', brass: '#C99A49', flame: '#FF9E2C', crestBg: '#5C616B' },
        obsidian_crypt: { stone: '#4E5563', trim: '#393F4B', rib: '#646D7D', iron: '#2A2F38', brass: '#B88940', flame: '#00E5FF', crestBg: '#2F3540' },
        weathered_sandstone: { stone: '#BFA47E', trim: '#947B5B', rib: '#D2B995', iron: '#3B3D42', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#7C6548' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const spanHalf = 0.66;
    const corniceH = 0.22;
    const springY = wallHeight * 0.55;
    const apexY = wallHeight - corniceH - 0.16;
    const archRise = apexY - springY;
    const archCenterX = (archRise * archRise - spanHalf * spanHalf) / (2 * spanHalf);
    const rArch = spanHalf + archCenterX;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: ribDepth - 0.06,
        ribD: ribDepth,
        pierW: 1.0 - spanHalf,
        spanHalf,
        dadoH: 0.44,
        corniceH,
        springY,
        apexY,
        archRise,
        archCenterX,
        rArch,
        rInnerShaft: 0.064,
        rColonnette: 0.044,
        rBoss: 0.115,
        hasTracerySpandrels,
        hasIronBrazierSconces
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);
    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.83,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matRib = makeMat('mat_gothic_rib', 'secondary_trim', {
        color: pal.rib,
        roughness: 0.78,
        metalness: 0.05,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalBossMat = makeCanvasDecal('mat_gothic_boss_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.rib,
            accentColor: pal.brass,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.58, metalness: 0.16, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_rib) matByName.mat_gothic_rib.color.set(p.rib);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(f);
            setDayEmissive(matByName.mat_gothic_flame, f, 0.30);
            setNightEmissive(matByName.mat_gothic_flame, f, 1.65);
        }
    });

    const evalPointedArc = (sideSgn, t) => {
        const angEnd = Math.atan2(L.archRise, -L.archCenterX);
        const ang = Math.PI + (angEnd - Math.PI) * t;
        const xLeft = L.archCenterX + L.rArch * Math.cos(ang);
        const y = L.springY + L.rArch * Math.sin(ang);
        return [sideSgn < 0 ? xLeft : -xLeft, y];
    };

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoBotH = L.dadoH * 0.58;
    const dadoTopH = L.dadoH - dadoBotH;
    const dadoBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, dadoBotH, L.ribD + 0.05, 0.014, 1, smoothVal));
    const dadoTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.024, dadoTopH, L.ribD + 0.018, 0.012, { segments: 1, smoothness: smoothVal, taper: 0.90 }));

    const shaftH = L.springY - L.dadoH + 0.04;
    const innerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rInnerShaft * 1.24, 0],
        [L.rInnerShaft * 1.24, 0.06],
        [L.rInnerShaft * 1.04, 0.11],
        [L.rInnerShaft, shaftH * 0.47],
        [L.rInnerShaft * 1.22, shaftH * 0.49],
        [L.rInnerShaft * 1.22, shaftH * 0.53],
        [L.rInnerShaft, shaftH * 0.55],
        [L.rInnerShaft, shaftH - 0.08],
        [L.rInnerShaft * 1.26, shaftH - 0.02],
        [L.rInnerShaft * 1.26, shaftH],
        [0, shaftH]
    ], 12);
    const colShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rColonnette * 1.25, 0],
        [L.rColonnette * 1.25, 0.05],
        [L.rColonnette, 0.10],
        [L.rColonnette, shaftH * 0.48],
        [L.rColonnette * 1.20, shaftH * 0.50],
        [L.rColonnette * 1.20, shaftH * 0.53],
        [L.rColonnette, shaftH * 0.55],
        [L.rColonnette, shaftH - 0.06],
        [L.rColonnette * 1.24, shaftH],
        [0, shaftH]
    ], 10);

    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.036, 0.15, L.ribD + 0.055, 0.014, { segments: 1, smoothness: smoothVal, taper: 1.18 }));
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.022, 0.055, L.ribD + 0.085, 0.010, 1, smoothVal));

    const leftColliderNodes = [];
    const rightColliderNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const pierX = sgn * (1.0 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dadoInsetX = sgn * (1.0 - L.pierW * 0.5 - 0.006);
        const dadoBot = markNamedPart(makeMesh(`pier_plinth_base_${tag}`, dadoBotGeo, matTrim));
        dadoBot.position.set(dadoInsetX, dadoBotH * 0.5, 0);
        animGroup.add(dadoBot);

        const dadoTop = makeMesh(`pier_plinth_cap_${tag}`, dadoTopGeo, matTrim);
        dadoTop.position.set(sgn * (1.0 - L.pierW * 0.5 - 0.012), dadoBotH + dadoTopH * 0.5, 0);
        animGroup.add(dadoTop);

        const innerShaft = markNamedPart(makeMesh(`pier_inner_shaft_${tag}`, innerShaftGeo, matRib));
        innerShaft.position.set(sgn * (L.spanHalf - 0.012), L.dadoH - 0.02, 0);
        animGroup.add(innerShaft);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = makeMesh(`pier_colonnette_${tag}_${zTag}`, colShaftGeo, matRib);
            col.position.set(sgn * (L.spanHalf + 0.09), L.dadoH - 0.02, zSgn * (L.wallD * 0.5 + 0.016));
            animGroup.add(col);
        }

        const capX = sgn * (L.spanHalf + (L.pierW - 0.036) * 0.5 - 0.01);
        const capital = markNamedPart(makeMesh(`pier_impost_capital_${tag}`, capitalGeo, matTrim));
        capital.position.set(capX, L.springY - 0.095, 0);
        animGroup.add(capital);

        const abacus = makeMesh(`pier_impost_abacus_${tag}`, abacusGeo, matRib);
        abacus.position.set(sgn * (L.spanHalf + (L.pierW - 0.022) * 0.5 - 0.015), L.springY - 0.005, 0);
        animGroup.add(abacus);

        if (sgn < 0) leftColliderNodes.push(pier, dadoBot);
        else rightColliderNodes.push(pier, dadoBot);
    }

    pierGeo.dispose();
    dadoBotGeo.dispose();
    dadoTopGeo.dispose();
    innerShaftGeo.dispose();
    colShaftGeo.dispose();
    capitalGeo.dispose();
    abacusGeo.dispose();

    const spandrelTopY = L.wallH - L.corniceH + 0.012;
    const spandrelD = Math.max(0.18, L.wallD - 0.10);
    const spandrelPts = [
        [-L.spanHalf - 0.025, spandrelTopY],
        [L.spanHalf + 0.025, spandrelTopY],
        [L.spanHalf + 0.025, L.springY],
        [L.spanHalf, L.springY]
    ];
    const arcSteps = 10;
    for (let i = 1; i <= arcSteps; i++) {
        spandrelPts.push(evalPointedArc(1, i / arcSteps));
    }
    for (let i = arcSteps - 1; i >= 0; i--) {
        spandrelPts.push(evalPointedArc(-1, i / arcSteps));
    }
    spandrelPts.push([-L.spanHalf - 0.025, L.springY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, spandrelD, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    spandrelMesh.position.set(0, 0, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const ribProfile = [
        [-0.50, -0.34], [-0.30, -0.50], [0.30, -0.50], [0.50, -0.34],
        [0.50, 0.34], [0.30, 0.50], [-0.30, 0.50], [-0.50, 0.34]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const pathPts = [];
        const hoodPts = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const [ax, ay] = evalPointedArc(sgn, t);
            pathPts.push([ax, ay, 0]);
            const dx = ax - (sgn < 0 ? L.archCenterX : -L.archCenterX);
            const dy = ay - L.springY;
            const len = Math.hypot(dx, dy) || 1;
            const nx = dx / len;
            const ny = dy / len;
            hoodPts.push([ax + nx * 0.088, ay + ny * 0.088, 0]);
        }

        const ribGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, [
            { t: 0, profile: ribProfile, scaleX: L.ribD, scaleY: 0.145 },
            { t: 0.5, profile: ribProfile, scaleX: L.ribD * 0.98, scaleY: 0.142 },
            { t: 1, profile: ribProfile, scaleX: L.ribD * 0.96, scaleY: 0.140 }
        ], { tubularSeg: 18, normalHint: [0, 0, 1], smoothCapNormals: false }));
        const ribMesh = markNamedPart(makeMesh(`gothic_arch_rib_${tag}`, ribGeo, matRib));
        animGroup.add(ribMesh);
        ribGeo.dispose();

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const hoodGeo = makeTaperedTube(hoodPts, [0.032, 0.028, 0.026], 16, 7, { profile: 'd_trim', normalHint: [0, 0, zSgn] });
            const hoodMesh = makeMesh(`arch_hood_mould_${tag}_${zTag}`, hoodGeo, matTrim);
            hoodMesh.position.z = zSgn * (L.ribD * 0.5 - 0.022);
            animGroup.add(hoodMesh);
            hoodGeo.dispose();
        }
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.105, 0.165], [0.105, 0.165], [0.082, -0.04], [0, -0.155], [-0.082, -0.04]
    ], L.ribD + 0.055, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_apex_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.apexY + 0.015, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const bossDiskGeo = makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss, 0.024],
        [L.rBoss * 0.86, 0.038],
        [0, 0.038]
    ], 16);
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const boss = markNamedPart(makeMesh(`keystone_boss_${zTag}`, bossDiskGeo, matRib));
        boss.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        boss.position.set(0, L.apexY + 0.02, zSgn * (L.ribD * 0.5 + 0.024));
        animGroup.add(boss);
        if (zSgn > 0) {
            mountSurfaceDecal('keystone_crest_decal', boss, decalBossMat, [L.rBoss * 1.56, L.rBoss * 1.56], {
                face: '+z',
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto'
            });
        }
    }
    bossDiskGeo.dispose();

    const runeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
    const runeGem = makeMesh('keystone_rune_gem', runeGemGeo, matFlame, false);
    runeGem.scale.set(0.75, 1.15, 0.65);
    runeGem.position.set(0, L.apexY - 0.09, L.ribD * 0.5 + 0.032);
    animGroup.add(runeGem);
    runeGemGeo.dispose();

    const cornice = markNamedPart(makeMesh('vault_top_cornice', makeRoundedBox(L.wallW, L.corniceH, L.ribD + 0.08, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const crownDeck = makeMesh('vault_crown_cap_strip', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.036, L.ribD - 0.06, 0.008, 1, smoothVal)), matRib);
    crownDeck.position.set(0, L.wallH - 0.012, 0);
    animGroup.add(crownDeck);

    const dentilGeo = makeRoundedBox(0.085, 0.055, 0.048, 0.006, 1, 2.5);
    const dentilXs = [-0.82, -0.50, -0.18, 0.18, 0.50, 0.82];
    for (let i = 0; i < dentilXs.length; i++) {
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const dentil = makeMesh(`cornice_corbel_${i + 1}_${zTag}`, dentilGeo, matRib);
            dentil.position.set(dentilXs[i], L.wallH - L.corniceH - 0.024, zSgn * (L.ribD * 0.5 + 0.012));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const ashlarSpecs = [
        [-0.82, L.dadoH + 0.42, L.wallD * 0.5 + 0.005],
        [0.82, L.dadoH + 0.78, L.wallD * 0.5 + 0.005],
        [-0.81, L.dadoH + 0.94, -(L.wallD * 0.5 + 0.005)],
        [0.83, L.dadoH + 0.36, -(L.wallD * 0.5 + 0.005)]
    ];
    const ashlarGeo = makeRoundedBox(0.18, 0.11, 0.018, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`pier_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    if (L.hasTracerySpandrels) {
        const ringGeo = new THREE.TorusGeometry(0.115, 0.022, 8, 16);
        const cuspGeo = makeRoundedBox(0.036, 0.088, 0.034, 0.008, 1, 2.4);
        const traceryY = L.springY + L.archRise * 0.64;

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const zPos = zSgn * (spandrelD * 0.5 + 0.014);
                const ring = markNamedPart(makeMesh(`spandrel_tracery_ring_${tag}_${zTag}`, ringGeo, matRib));
                ring.position.set(sgn * 0.44, traceryY, zPos);
                animGroup.add(ring);

                for (let k = 0; k < 3; k++) {
                    const ang = (k * Math.PI * 2) / 3 + Math.PI * 0.5;
                    const cusp = makeMesh(`spandrel_cusp_${tag}_${zTag}_${k + 1}`, cuspGeo, matTrim);
                    cusp.position.set(sgn * 0.44 + Math.cos(ang) * 0.056, traceryY + Math.sin(ang) * 0.056, zPos);
                    cusp.rotation.z = ang - Math.PI * 0.5;
                    animGroup.add(cusp);
                }

                const springerPts = [
                    [sgn * (L.spanHalf + 0.08), L.springY + 0.01, zSgn * (L.ribD * 0.42)],
                    [sgn * (L.spanHalf + 0.02), L.springY + 0.24, zSgn * (L.ribD * 0.56)],
                    [sgn * (L.spanHalf - 0.06), L.springY + 0.46, zSgn * (L.ribD * 0.68)]
                ];
                const springerGeo = makeTaperedTube(springerPts, [0.048, 0.040, 0.030], 10, 7, { profile: 'd_trim', normalHint: [0, 1, 0] });
                const springer = markNamedPart(makeMesh(`vault_rib_springer_${tag}_${zTag}`, springerGeo, matRib));
                animGroup.add(springer);
                springerGeo.dispose();
            }
        }
        ringGeo.dispose();
        cuspGeo.dispose();
    }

    if (L.hasIronBrazierSconces) {
        const sconceY = Math.min(L.springY - 0.28, 1.56);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.024, 0.006, 1, 2.5));
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.032, 0],
            [0.072, 0.055],
            [0.082, 0.095],
            [0.066, 0.095],
            [0.056, 0.060],
            [0, 0.048]
        ], 8);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.028, 0.042, L.wallD + 0.024, 0.006, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const sx = sgn * (L.spanHalf + 0.165);
            const zFront = L.wallD * 0.5;

            const collarBand = makeMesh(`pier_iron_collar_${tag}`, bandGeo, matIron);
            collarBand.position.set(sgn * (1.0 - L.pierW * 0.5 - 0.008), L.dadoH + 0.18, 0);
            animGroup.add(collarBand);

            const plate = markNamedPart(makeMesh(`sconce_backplate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sconceY, zFront + 0.012);
            animGroup.add(plate);

            const armPts = [
                [sx, sconceY - 0.06, zFront + 0.015],
                [sx, sconceY - 0.03, zFront + 0.105],
                [sx, sconceY + 0.02, zFront + 0.145]
            ];
            const armGeo = makeTaperedTube(armPts, [0.016, 0.014, 0.012], 8, 6);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const bowl = markNamedPart(makeMesh(`sconce_brazier_bowl_${tag}`, bowlGeo, matBrass));
            bowl.position.set(sx, sconceY + 0.01, zFront + 0.145);
            animGroup.add(bowl);

            const flame = markNamedPart(makeMesh(`sconce_ember_core_${tag}`, coreGeo, matFlame, false));
            flame.scale.set(0.88, 1.28, 0.88);
            flame.position.set(sx, sconceY + 0.125, zFront + 0.145);
            animGroup.add(flame);
        }
        plateGeo.dispose();
        bowlGeo.dispose();
        coreGeo.dispose();
        bandGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vault_crown', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(leftColliderNodes, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColliderNodes, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrelMesh, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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