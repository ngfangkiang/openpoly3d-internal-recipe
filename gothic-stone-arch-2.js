// Asset: gothic_stone_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic Pointed Stone Arch with Engaged Nook Shafts, Tracery/Portcullis & Wall Lanterns

export const meta = {
    id: 'gothic_stone_arch',
    name: 'Gothic Stone Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_portal', 'tiling_wall'],
    sceneTags: ['gothic', 'stone', 'arch', 'cathedral', 'dungeon', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_crypt', 'mossy_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'lancet_tracery', options: ['lancet_tracery', 'open_pointed', 'iron_portcullis'] },
        hasBrazierLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Lancet Arch',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 3.0, archStyle: 'lancet_tracery', hasBrazierLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Pointed Arch',
            values: { colorway: 'cathedral_limestone', accentColor: '', wallHeight: 2.6, archStyle: 'open_pointed', hasBrazierLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cathedral Tracery',
            values: { colorway: 'cathedral_limestone', accentColor: '#D4A24C', wallHeight: 3.4, archStyle: 'lancet_tracery', hasBrazierLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Portcullis',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, archStyle: 'iron_portcullis', hasBrazierLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Abbey Passage',
            values: { colorway: 'mossy_abbey', accentColor: '#3FB950', wallHeight: 3.2, archStyle: 'open_pointed', hasBrazierLanterns: true, nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_wall', 'gothic_iron_gate', 'gothic_floor_tile', 'gothic_pillar_column'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_crypt', 'mossy_abbey'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['lancet_tracery', 'open_pointed', 'iron_portcullis'], 'lancet_tracery');
    const hasBrazierLanterns = options.hasBrazierLanterns !== undefined ? Boolean(options.hasBrazierLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, hasBrazierLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: { stone: '#848B96', trim: '#636A75', darkStone: '#4B525C', iron: '#353B45', brass: '#CFA049', flame: '#FF9E2C' },
        obsidian_crypt: { stone: '#535A66', trim: '#3D434E', darkStone: '#2B303A', iron: '#282D36', brass: '#B8893D', flame: '#FF9E2C' },
        mossy_abbey: { stone: '#68776D', trim: '#4E5C53', darkStone: '#3B4740', iron: '#2F363C', brass: '#B9984D', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const openW = 1.20;
    const openHalfW = openW * 0.5;
    const corniceH = 0.24;
    const springY = Number((wallHeight * 0.54).toFixed(4));
    const apexY = Number((wallHeight - corniceH - 0.26).toFixed(4));
    const archRise = apexY - springY;
    const arcCenterOffset = (archRise * archRise - openHalfW * openHalfW) / (2 * openHalfW);
    const rArch = openHalfW + arcCenterOffset;
    const arcApexAngle = Math.acos(arcCenterOffset / rArch);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        openW,
        openHalfW,
        pierW: (2.0 - openW) * 0.5,
        dadoH: 0.44,
        corniceH,
        springY,
        apexY,
        archRise,
        arcCenterOffset,
        rArch,
        arcApexAngle,
        rColumn: 0.056,
        smooth: roleProfile.smoothness || 2.5
    });

    const evalRightArchPoint = (t, rOffset = 0) => {
        const ang = t * L.arcApexAngle;
        const rad = L.rArch + rOffset;
        const x = -L.arcCenterOffset + rad * Math.cos(ang);
        const y = L.springY + rad * Math.sin(ang);
        return [Math.max(0, x), y];
    };

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_gothic_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_gothic_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_gothic_rosette_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkStone, primaryColor: pal.stone, accentColor: pal.brass, transparentBg: false
        });
    }, { size: 256, roughness: 0.80, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_dark) matByName.mat_gothic_dark.color.set(p.darkStone);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_flame) {
            matByName.mat_gothic_flame.color.set(f);
            setDayEmissive(matByName.mat_gothic_flame, f, 0.35);
            setNightEmissive(matByName.mat_gothic_flame, f, 1.65);
        }
    });

    // 1. Primary Structural Piers (Exact 2.000m Mating Faces)
    const pierBodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierBodyH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.056, 0.014, 2, 2.5));
    const dadoCapGeo = makeRoundedBox(L.pierW - 0.022, 0.055, L.wallD + 0.072, 0.012, 1, 2.5);
    const buttressH = L.springY - L.dadoH + 0.22;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, buttressH, L.wallD + 0.08, 0.014, 1, 2.5));
    const buttressCapGeo = makeBeveledExtrude([[-0.085, 0], [0.085, 0], [0.062, 0.11], [-0.062, 0.11]], L.wallD + 0.092, 0.010, { axis: 'z', cornerRadius: 0.010 });

    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.32, 0], [L.rColumn * 1.32, 0.08], [L.rColumn * 1.05, 0.13],
        [L.rColumn, 0.17], [L.rColumn * 0.96, L.springY - 0.19], [L.rColumn * 1.15, L.springY - 0.13],
        [L.rColumn * 1.48, L.springY - 0.05], [L.rColumn * 1.52, L.springY], [0, L.springY]
    ], 12);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rColumn * 3.2, 0.065, L.wallD + 0.04, 0.010, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierBodyH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`arch_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * (L.openHalfW + (L.pierW - 0.012) * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matDarkStone);
        dadoCap.position.set(sgn * (L.openHalfW + (L.pierW - 0.022) * 0.5), L.dadoH + 0.026, 0);
        animGroup.add(dadoCap);

        const buttressX = sgn * (L.openHalfW + 0.22);
        const buttress = markNamedPart(makeMesh(`arch_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(buttressX, L.dadoH + buttressH * 0.5, 0);
        animGroup.add(buttress);

        const buttressCap = makeMesh(`arch_buttress_cap_${tag}`, buttressCapGeo, matDarkStone);
        buttressCap.position.set(buttressX, L.dadoH + buttressH - 0.008, 0);
        animGroup.add(buttressCap);

        const shaft = markNamedPart(makeMesh(`nook_column_${tag}`, colShaftGeo, matTrim));
        shaft.position.set(sgn * (L.openHalfW + 0.018), 0, 0);
        animGroup.add(shaft);

        const abacus = makeMesh(`nook_abacus_${tag}`, abacusGeo, matDarkStone);
        abacus.position.set(sgn * (L.openHalfW + 0.032), L.springY + 0.024, 0);
        animGroup.add(abacus);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    buttressGeo.dispose();
    buttressCapGeo.dispose();
    colShaftGeo.dispose();
    abacusGeo.dispose();

    // 2. Pointed Gothic Arch Spandrel & Molded Front/Back Archivolts
    const spandrelTopY = pierBodyH;
    const spandrelPts = [];
    const arcSegs = 10;
    spandrelPts.push([-L.openHalfW - 0.016, spandrelTopY]);
    spandrelPts.push([L.openHalfW + 0.016, spandrelTopY]);
    spandrelPts.push([L.openHalfW + 0.016, L.springY]);
    for (let i = 0; i <= arcSegs; i++) {
        const [px, py] = evalRightArchPoint(i / arcSegs, 0);
        spandrelPts.push([px, py]);
    }
    for (let i = arcSegs - 1; i >= 0; i--) {
        const [px, py] = evalRightArchPoint(i / arcSegs, 0);
        spandrelPts.push([-px, py]);
    }
    spandrelPts.push([-L.openHalfW - 0.016, L.springY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.020, 0.010, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const ribZ = zSgn * (L.wallD * 0.5 + 0.008);
        for (const xSgn of [1, -1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const ribPts = [];
            for (let i = 0; i <= 10; i++) {
                const [px, py] = evalRightArchPoint(i / 10, 0.036);
                ribPts.push([xSgn * px, py, ribZ]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.044, 14, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, zSgn] });
            const ribMesh = makeMesh(`arch_archivolt_${zTag}_${xTag}`, ribGeo, matTrim);
            animGroup.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.105, 0.135], [0.105, 0.135], [0.068, -0.115], [0, -0.155], [-0.068, -0.115]
    ], L.wallD + 0.084, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.apexY + 0.045, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 3. Two-Tier Gothic Cornice & Corbel Blocks (2.000m Locked)
    const corniceMainH = L.corniceH * 0.62;
    const corniceCapH = L.corniceH - corniceMainH;
    const corniceMain = markNamedPart(makeMesh(
        'arch_cornice_main',
        makeRoundedBox(L.wallW, corniceMainH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMain.position.set(0, pierBodyH + corniceMainH * 0.5, 0);
    animGroup.add(corniceMain);

    const corniceCap = markNamedPart(makeMesh(
        'arch_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, corniceCapH, L.wallD + 0.104, 0.014, 1, 2.5)),
        matDarkStone
    ));
    corniceCap.position.set(0, L.wallH - corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    const corbelGeo = makeRoundedBox(0.11, 0.095, 0.075, 0.010, 1, 2.6);
    const corbelXs = [-0.82, -0.44, 0, 0.44, 0.82];
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < corbelXs.length; i++) {
            const corbel = makeMesh(`cornice_corbel_${zTag}_${i + 1}`, corbelGeo, matDarkStone);
            corbel.position.set(corbelXs[i], pierBodyH - 0.048, zSgn * (L.wallD * 0.5 + 0.024));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // 4. Spandrel Medallions + Carved Heraldic Decals (Front & Back)
    const medallionGeo = makeLatheProfile([
        [0, 0], [0.102, 0], [0.102, 0.022], [0.088, 0.032], [0, 0.032]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const spandrelMedY = L.apexY - 0.12;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const medF = makeMesh(`spandrel_medallion_f_${tag}`, medallionGeo, matTrim);
        medF.position.set(sgn * 0.48, spandrelMedY, L.wallD * 0.5 - 0.012);
        animGroup.add(medF);
        mountSurfaceDecal(`spandrel_decal_f_${tag}`, medF, matMedallion, [0.155, 0.155], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
        });

        const medB = makeMesh(`spandrel_medallion_b_${tag}`, medallionGeo, matTrim);
        medB.rotation.y = Math.PI;
        medB.position.set(sgn * 0.48, spandrelMedY, -(L.wallD * 0.5 - 0.012));
        animGroup.add(medB);
    }
    medallionGeo.dispose();

    // 5. Structure Variant: Gothic Lancet Tracery OR Wrought-Iron Portcullis
    if (archStyle === 'lancet_tracery') {
        const ringY = L.apexY - 0.25;
        const ringGeo = new THREE.TorusGeometry(0.115, 0.024, 8, 18);
        const traceryRing = markNamedPart(makeMesh('tracery_oculus_ring', ringGeo, matTrim));
        traceryRing.position.set(0, ringY, 0);
        animGroup.add(traceryRing);
        ringGeo.dispose();

        const finialGeo = makeFaceted(makeLatheProfile([
            [0, -0.09], [0.038, -0.02], [0.026, 0.05], [0, 0.11]
        ], 6));
        const finial = makeMesh('tracery_boss_finial', finialGeo, matBrass);
        finial.position.set(0, ringY, 0);
        animGroup.add(finial);
        finialGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const [pStartX, pStartY] = evalRightArchPoint(0.28, -0.015);
            const [pMidX, pMidY] = evalRightArchPoint(0.62, -0.105);
            const cuspPts = [
                [sgn * (pStartX + 0.02), pStartY, 0],
                [sgn * pMidX, pMidY, 0],
                [sgn * 0.11, ringY - 0.02, 0]
            ];
            const cuspGeo = makeTaperedTube(cuspPts, [0.032, 0.028, 0.026], 10, 8, { profile: 'round' });
            const cuspMesh = markNamedPart(makeMesh(`tracery_cusp_${tag}`, cuspGeo, matTrim));
            animGroup.add(cuspMesh);
            cuspGeo.dispose();
        }
    } else if (archStyle === 'iron_portcullis') {
        const barBotY = L.springY + 0.10;
        const barXs = [-0.40, -0.20, 0, 0.20, 0.40];
        const spikeTipGeo = makeFaceted(makeLatheProfile([[0, 0], [0.024, 0.08], [0, 0.08]], 4));

        for (let i = 0; i < barXs.length; i++) {
            const bx = barXs[i];
            const dx = Math.abs(bx) + L.arcCenterOffset;
            const topY = L.springY + Math.sqrt(Math.max(0.04, L.rArch * L.rArch - dx * dx)) + 0.025;
            const barH = Math.max(0.18, topY - barBotY);
            const barMesh = markNamedPart(makeMesh(
                `portcullis_bar_${i + 1}`,
                makeRoundedBox(0.036, barH, 0.036, 0.006, 1, 2.6),
                matIron
            ));
            barMesh.position.set(bx, barBotY + barH * 0.5, 0);
            animGroup.add(barMesh);

            const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeTipGeo, matIron);
            spike.position.set(bx, barBotY - 0.075, 0);
            animGroup.add(spike);
        }
        spikeTipGeo.dispose();

        for (const [ci, cy] of [[1, barBotY + 0.12], [2, barBotY + 0.40]]) {
            const dy = cy - L.springY;
            const spanHalfW = Math.max(0.18, Math.sqrt(Math.max(0.04, L.rArch * L.rArch - dy * dy)) - L.arcCenterOffset + 0.03);
            const rail = markNamedPart(makeMesh(
                `portcullis_rail_${ci}`,
                bakeConvexEdgeHighlight(makeRoundedBox(spanHalfW * 2, 0.046, 0.056, 0.008, 1, 2.6)),
                matIron
            ));
            rail.position.set(0, cy, 0);
            animGroup.add(rail);
        }
    }

    // 6. Structure Variant: Wrought-Iron Gothic Wall Lanterns
    if (hasBrazierLanterns) {
        const lanternY = L.springY - 0.12;
        const bracketGeo = makeRoundedBox(0.052, 0.22, 0.038, 0.008, 1, 2.6);
        const armGeo = makeRoundedBox(0.036, 0.036, 0.16, 0.006, 1, 2.6);
        const cageGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.076, 0.12], [0.064, 0.15], [0, 0.15]
        ], 6);
        const hoodGeo = makeLatheProfile([
            [0, 0], [0.088, 0], [0.052, 0.06], [0.016, 0.11], [0, 0.12]
        ], 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.050, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.openHalfW + 0.22);
            const frontZ = L.wallD * 0.5 + 0.04;

            const bracket = makeMesh(`lantern_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(lx, lanternY, frontZ + 0.012);
            animGroup.add(bracket);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, lanternY + 0.05, frontZ + 0.08);
            animGroup.add(arm);

            const cage = markNamedPart(makeMesh(`lantern_brazier_${tag}`, cageGeo, matIron));
            cage.position.set(lx, lanternY - 0.04, frontZ + 0.14);
            animGroup.add(cage);

            const hood = makeMesh(`lantern_hood_${tag}`, hoodGeo, matBrass);
            hood.position.set(lx, lanternY + 0.16, frontZ + 0.14);
            animGroup.add(hood);

            const flame = makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(lx, lanternY + 0.12, frontZ + 0.14);
            animGroup.add(flame);
        }
        bracketGeo.dispose();
        armGeo.dispose();
        cageGeo.dispose();
        hoodGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Tertiary Anti-Tiling Masonry Ashlar Relief (Front & Back, Inboard of |x| <= 0.86)
    const ashlarSpecs = [
        [-0.78, 0.78, L.wallD * 0.5 + 0.008],
        [0.80, 1.18, L.wallD * 0.5 + 0.008],
        [-0.76, 1.92, L.wallD * 0.5 + 0.008],
        [0.78, 0.86, -(L.wallD * 0.5 + 0.008)],
        [-0.80, 1.44, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        const stone = makeMesh(`arch_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matDarkStone);
        stone.position.set(ax, Math.min(ay, pierBodyH - 0.18), az);
        stone.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // 8. Modular 2.0m Snap Sockets & Walkthrough Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03]
    });
    const headerColH = L.wallH - L.apexY;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.apexY + headerColH * 0.5, 0],
        halfExtents: [L.openHalfW, headerColH * 0.5, L.wallD * 0.5 + 0.05]
    });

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