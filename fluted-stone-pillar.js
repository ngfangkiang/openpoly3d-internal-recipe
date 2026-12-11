// Asset: fluted_stone_pillar | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Classical Greco-Roman fluted stone column with stepped plinth, Attic base, 3-drum entasis shaft, switchable Ionic/Doric/Ruined capital, and asymmetric ivy + bronze sconce.

export const meta = {
    id: 'fluted_stone_pillar',
    name: 'Fluted Stone Pillar',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'stackable_capital', 'night_brazier'],
    sceneTags: ['pillar', 'column', 'fluted', 'stone', 'greco_roman', 'temple', 'ruin', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'weathered_travertine', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.6, step: 0.2 },
        capitalStyle: { type: 'select', group: 'structure', default: 'ionic_scroll', options: ['ionic_scroll', 'doric_echinus', 'ruined_broken'] },
        hasIvyAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ionic Marble Pillar', values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 3.6, capitalStyle: 'ionic_scroll', hasIvyAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Doric Column', values: { colorway: 'weathered_travertine', accentColor: '', columnHeight: 2.6, capitalStyle: 'doric_echinus', hasIvyAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Temple Colonnade', values: { colorway: 'pentelic_marble', accentColor: '#D4A24C', columnHeight: 4.6, capitalStyle: 'ionic_scroll', hasIvyAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lit Obsidian Torch Pillar', values: { colorway: 'obsidian_temple', accentColor: '#FF9E2C', columnHeight: 3.8, capitalStyle: 'ionic_scroll', hasIvyAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruined Broken Column', values: { colorway: 'weathered_travertine', accentColor: '#56A846', columnHeight: 3.2, capitalStyle: 'ruined_broken', hasIvyAndBrazier: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_temple_arch', 'classical_marble_brazier', 'laurel_stone_pedestal', 'amphora_ruin_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'weathered_travertine', 'obsidian_temple'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 2.6, 4.6, 3.6);
    const capitalStyle = pick(options.capitalStyle, ['ionic_scroll', 'doric_echinus', 'ruined_broken'], 'ionic_scroll');
    const hasIvyAndBrazier = options.hasIvyAndBrazier !== undefined ? Boolean(options.hasIvyAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, capitalStyle, hasIvyAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: { stone: '#E6E0D5', trim: '#CFC6B6', bronze: '#C89B4B', ivy: '#4E8C44', flame: '#FF9E2C', plaqueBg: '#4A433A' },
        weathered_travertine: { stone: '#C9B89D', trim: '#A69378', bronze: '#9E7B42', ivy: '#3E7A3C', flame: '#FF8C24', plaqueBg: '#524638' },
        obsidian_temple: { stone: '#4B525E', trim: '#363C46', bronze: '#D4A24C', ivy: '#3A7D56', flame: '#00E5FF', plaqueBg: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const flameHex = resolveHex(accentColor, pal.flame);

    const plinthH = 0.16 * S;
    const pedH = 0.44 * S;
    const pedCapH = 0.09 * S;
    const baseH = 0.24 * S;
    const capH = capitalStyle === 'ruined_broken' ? 0.18 * S : (capitalStyle === 'ionic_scroll' ? 0.36 * S : 0.32 * S);
    const shaftStartY = plinthH + pedH + pedCapH + baseH - 0.03 * S;
    const rawShaftH = Math.max(1.2 * S, columnHeight * S - shaftStartY - capH);
    const shaftH = capitalStyle === 'ruined_broken' ? rawShaftH * 0.72 : rawShaftH;
    const topMountY = shaftStartY + shaftH + capH;

    const L = strictLayout({
        S,
        plinthW: 1.48 * S, plinthH, plinthD: 1.48 * S,
        pedW: 1.06 * S, pedH, pedD: 1.06 * S,
        pedCapW: 1.16 * S, pedCapH, pedCapD: 1.16 * S,
        baseH,
        rBaseOut: 0.46 * S,
        rShaftBot: 0.34 * S,
        rShaftMid: 0.325 * S,
        rShaftTop: 0.29 * S,
        shaftStartY,
        shaftH,
        capH,
        abacusW: 0.96 * S,
        topMountY,
        sconceY: shaftStartY + shaftH * 0.56
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.topMountY]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.topMountY]
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIvy = makeMat('mat_pillar_ivy', 'primary_surface', {
        color: pal.ivy, roughness: 0.72, metalness: 0.02
    });
    const matFlame = makeMat('mat_pillar_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_ivy) matByName.mat_pillar_ivy.color.set(p.ivy);
        if (matByName.mat_pillar_flame) {
            matByName.mat_pillar_flame.color.set(f);
            setDayEmissive(matByName.mat_pillar_flame, f, 0.32);
            setNightEmissive(matByName.mat_pillar_flame, f, 1.6);
        }
    });

    const plinth = markNamedPart(makeMesh('pillar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.04 * S, 0.10 * S, 0.012 * S, 1, 2.5));
    let studIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            studIdx++;
            const stud = makeMesh(`pillar_plinth_stud_${studIdx}`, studGeo, matBronze);
            stud.position.set(sx * (L.plinthW * 0.5 - 0.14 * S), L.plinthH + 0.01 * S, sz * (L.plinthD * 0.5 - 0.14 * S));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const pedY0 = L.plinthH - 0.01 * S;
    const pedestal = markNamedPart(makeMesh('pillar_pedestal', makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.035 * S, 2, 2.5, 0.96), matStone));
    pedestal.position.set(0, pedY0 + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const recessW = L.pedW * 0.64;
    const recessH = L.pedH * 0.68;
    const recessD = 0.08 * S;
    const frontRecess = markNamedPart(makeMesh('pillar_pedestal_tablet', makeRecessedPanel(recessW, recessH, recessD, 0.045 * S, 0.035 * S, 0.01 * S), matTrim));
    frontRecess.position.set(0, pedY0 + L.pedH * 0.5, L.pedD * 0.5 - 0.01 * S);
    animGroup.add(frontRecess);

    const backRecess = makeMesh('pillar_pedestal_tablet_back', makeRecessedPanel(recessW, recessH, recessD, 0.045 * S, 0.035 * S, 0.01 * S), matTrim);
    backRecess.position.set(0, pedY0 + L.pedH * 0.5, -(L.pedD * 0.5 - 0.01 * S));
    backRecess.rotation.y = Math.PI;
    animGroup.add(backRecess);

    const plaqueMat = makeCanvasDecal('mat_pillar_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx2d.lineWidth = w * 0.015;
        ctx2d.strokeRect(w * 0.13, h * 0.16, w * 0.74, h * 0.68);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IV', w * 0.5, h * 0.52, w * 0.5);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.24, transparent: false });
    mountSurfaceDecal('pillar_pedestal_plaque_decal', frontRecess, plaqueMat, [recessW * 0.78, recessH * 0.72], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pedCapY = pedY0 + L.pedH - 0.01 * S;
    const pedCap = markNamedPart(makeMesh('pillar_pedestal_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.pedCapW, L.pedCapH, L.pedCapD, 0.025 * S, 2, 2.5)), matTrim));
    pedCap.position.set(0, pedCapY + L.pedCapH * 0.5, 0);
    animGroup.add(pedCap);

    const baseY0 = pedCapY + L.pedCapH - 0.01 * S;
    const atticPts = [
        [0, 0],
        [L.rBaseOut, 0],
        [L.rBaseOut * 1.02, L.baseH * 0.18],
        [L.rBaseOut * 0.94, L.baseH * 0.34],
        [L.rBaseOut * 0.80, L.baseH * 0.48],
        [L.rBaseOut * 0.84, L.baseH * 0.62],
        [L.rBaseOut * 0.90, L.baseH * 0.74],
        [L.rShaftBot * 1.08, L.baseH * 0.88],
        [L.rShaftBot * 1.02, L.baseH],
        [0, L.baseH]
    ];
    const atticBase = markNamedPart(makeMesh('pillar_attic_base', makeLatheProfile(atticPts, 24), matStone));
    atticBase.position.set(0, baseY0, 0);
    animGroup.add(atticBase);

    const baseRingGeo = new THREE.TorusGeometry(L.rBaseOut * 0.85, 0.022 * S, 8, 24);
    const baseRing = makeMesh('pillar_base_bronze_ring', baseRingGeo, matBronze);
    baseRing.rotation.x = Math.PI * 0.5;
    baseRing.position.set(0, baseY0 + L.baseH * 0.52, 0);
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const fluteCount = 12;
    const fluteProfile = [];
    const fluteStep = (Math.PI * 2) / fluteCount;
    for (let f = 0; f < fluteCount; f++) {
        const samples = [
            [0.0, 1.0],
            [0.24, 0.91],
            [0.50, 0.86],
            [0.76, 0.91]
        ];
        for (const [frac, rad] of samples) {
            const ang = (f + frac) * fluteStep;
            fluteProfile.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
    }

    const evalShaftRadius = (y) => {
        const u = clamp((y - L.shaftStartY) / Math.max(0.01, L.shaftH), 0, 1, 0);
        const entasis = Math.sin(u * Math.PI) * 0.018 * S;
        return L.rShaftBot * (1 - u) + L.rShaftTop * u + entasis;
    };

    const drumCount = 3;
    const drumGap = 0.016 * S;
    const drumH = (L.shaftH - drumGap * (drumCount - 1)) / drumCount;
    for (let d = 0; d < drumCount; d++) {
        const yBot = L.shaftStartY + d * (drumH + drumGap) - 0.01 * S;
        const yTop = yBot + drumH + 0.02 * S;
        const yMid = (yBot + yTop) * 0.5;
        const rBot = evalShaftRadius(yBot);
        const rMid = evalShaftRadius(yMid);
        const rTop = evalShaftRadius(yTop);
        const drumGeo = makeLoftSurface(
            [[0, yBot, 0], [0, yMid, 0], [0, yTop, 0]],
            [
                { t: 0, profile: fluteProfile, scale: rBot },
                { t: 0.5, profile: fluteProfile, scale: rMid },
                { t: 1, profile: fluteProfile, scale: rTop }
            ],
            { tubularSeg: 6, radialSeg: fluteProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
        const drumMesh = markNamedPart(makeMesh(`pillar_fluted_drum_${d + 1}`, drumGeo, matStone));
        if (capitalStyle === 'ruined_broken' && d === 2) {
            drumMesh.rotation.y = 0.04;
        }
        animGroup.add(drumMesh);

        if (d < drumCount - 1) {
            const jointY = yTop - 0.01 * S;
            const rJoint = evalShaftRadius(jointY) * 0.87;
            const jointGeo = makeLatheProfile([[0, 0], [rJoint, 0], [rJoint, drumGap + 0.025 * S], [0, drumGap + 0.025 * S]], 20);
            const jointDisk = makeMesh(`pillar_mortar_joint_${d + 1}`, jointGeo, matTrim);
            jointDisk.position.set(0, jointY - 0.012 * S, 0);
            animGroup.add(jointDisk);
        }
    }

    const capY0 = L.shaftStartY + L.shaftH - 0.01 * S;
    const rNeck = L.rShaftTop;

    if (capitalStyle === 'ruined_broken') {
        const breakGeo = makeFaceted(makeSmoothBlob(rNeck * 0.96, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 42 }));
        const breakCap = markNamedPart(makeMesh('pillar_broken_crown', breakGeo, matStone));
        breakCap.position.set(0.01 * S, capY0 + 0.04 * S, -0.01 * S);
        breakCap.rotation.set(0.14, 0.3, -0.18);
        animGroup.add(breakCap);

        const dowelGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.16 * S], [0.032 * S, 0.18 * S], [0, 0.18 * S]], 10);
        const dowel = markNamedPart(makeMesh('pillar_broken_dowel', dowelGeo, matBronze));
        dowel.position.set(0, capY0 + 0.06 * S, 0);
        dowel.rotation.z = 0.08;
        animGroup.add(dowel);

        const fallenLen = 0.52 * S;
        const rFallen = L.rShaftTop * 0.88;
        const fallenGeo = makeLoftSurface(
            [[0, -fallenLen * 0.5, 0], [0, 0, 0], [0, fallenLen * 0.5, 0]],
            [
                { t: 0, profile: fluteProfile, scale: rFallen },
                { t: 0.5, profile: fluteProfile, scale: rFallen * 1.01 },
                { t: 1, profile: fluteProfile, scale: rFallen * 0.98 }
            ],
            { tubularSeg: 4, radialSeg: fluteProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        );
        const fallenDrum = markNamedPart(makeMesh('pillar_fallen_drum', fallenGeo, matStone));
        fallenDrum.position.set(-0.46 * S, L.plinthH + rFallen * 0.86, 0.44 * S);
        fallenDrum.rotation.set(0, 0.52, Math.PI * 0.5);
        animGroup.add(fallenDrum);

        const rubbleCoords = [
            [0.48 * S, L.plinthH + 0.07 * S, 0.48 * S, 0.12 * S],
            [0.36 * S, L.plinthH + 0.05 * S, -0.50 * S, 0.09 * S],
            [-0.48 * S, L.plinthH + 0.06 * S, -0.44 * S, 0.10 * S]
        ];
        for (let ri = 0; ri < rubbleCoords.length; ri++) {
            const [rx, ry, rz, rSize] = rubbleCoords[ri];
            const rubGeo = makeFaceted(makeSmoothBlob(rSize, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 100 + ri }));
            const rub = makeMesh(`pillar_rubble_${ri + 1}`, rubGeo, matTrim);
            rub.position.set(rx, ry, rz);
            rub.rotation.y = ri * 1.1;
            animGroup.add(rub);
        }
    } else {
        const neckPts = [
            [0, 0],
            [rNeck * 0.98, 0],
            [rNeck * 1.08, 0.04 * S],
            [rNeck * 1.02, 0.075 * S],
            [0, 0.075 * S]
        ];
        const neckRing = markNamedPart(makeMesh('pillar_necking_ring', makeLatheProfile(neckPts, 24), matTrim));
        neckRing.position.set(0, capY0, 0);
        animGroup.add(neckRing);

        const collarGeo = new THREE.TorusGeometry(rNeck * 1.03, 0.02 * S, 8, 24);
        const bronzeCollar = makeMesh('pillar_bronze_collar', collarGeo, matBronze);
        bronzeCollar.rotation.x = Math.PI * 0.5;
        bronzeCollar.position.set(0, capY0 + 0.036 * S, 0);
        animGroup.add(bronzeCollar);
        collarGeo.dispose();

        const echinusY0 = capY0 + 0.065 * S;
        const echinusH = capitalStyle === 'ionic_scroll' ? 0.14 * S : 0.13 * S;
        const echinusPts = [
            [0, 0],
            [rNeck * 1.02, 0],
            [rNeck * 1.16, echinusH * 0.35],
            [rNeck * 1.38, echinusH * 0.78],
            [rNeck * 1.44, echinusH],
            [0, echinusH]
        ];
        const echinus = markNamedPart(makeMesh('pillar_echinus', makeLatheProfile(echinusPts, 24), matStone));
        echinus.position.set(0, echinusY0, 0);
        animGroup.add(echinus);

        if (capitalStyle === 'ionic_scroll') {
            const rVolute = 0.145 * S;
            const bolsterLen = L.abacusW * 0.76;
            const bolsterPts = [
                [0, -bolsterLen * 0.5],
                [rVolute, -bolsterLen * 0.5],
                [rVolute * 1.04, -bolsterLen * 0.36],
                [rVolute * 0.88, 0],
                [rVolute * 1.04, bolsterLen * 0.36],
                [rVolute, bolsterLen * 0.5],
                [0, bolsterLen * 0.5]
            ];
            const bolsterGeo = makeLatheProfile(bolsterPts, 20);
            const eyeGeo = new THREE.TorusGeometry(rVolute * 0.56, 0.024 * S, 8, 18);
            const bossGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.03 * S], [0, 0.035 * S]], 12);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const volX = sgn * (L.abacusW * 0.42);
                const volY = echinusY0 + echinusH * 0.55;
                const bolster = markNamedPart(makeMesh(`pillar_ionic_volute_${tag}`, bolsterGeo, matStone));
                bolster.position.set(volX, volY, 0);
                bolster.rotation.x = Math.PI * 0.5;
                animGroup.add(bolster);

                for (const zSgn of [-1, 1]) {
                    const zTag = zSgn > 0 ? 'f' : 'b';
                    const scrollRing = makeMesh(`pillar_volute_ring_${tag}_${zTag}`, eyeGeo, matTrim);
                    scrollRing.position.set(volX, volY, zSgn * (bolsterLen * 0.5 + 0.008 * S));
                    animGroup.add(scrollRing);

                    const boss = makeMesh(`pillar_volute_boss_${tag}_${zTag}`, bossGeo, matBronze);
                    boss.position.set(volX, volY, zSgn * (bolsterLen * 0.5 + 0.005 * S));
                    boss.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                    animGroup.add(boss);
                }
            }
            bolsterGeo.dispose();
            eyeGeo.dispose();
            bossGeo.dispose();
        }

        const abacusY0 = echinusY0 + echinusH - 0.01 * S;
        const abacusLowerH = 0.08 * S;
        const abacusUpperH = 0.075 * S;
        const abacusLower = markNamedPart(makeMesh('pillar_abacus_lower', makeRoundedBox(L.abacusW * 0.92, abacusLowerH, L.abacusW * 0.92, 0.02 * S, 2, 2.5), matTrim));
        abacusLower.position.set(0, abacusY0 + abacusLowerH * 0.5, 0);
        animGroup.add(abacusLower);

        const abacusUpper = markNamedPart(makeMesh('pillar_abacus_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, abacusUpperH, L.abacusW, 0.022 * S, 2, 2.5)), matStone));
        abacusUpper.position.set(0, abacusY0 + abacusLowerH + abacusUpperH * 0.5 - 0.008 * S, 0);
        animGroup.add(abacusUpper);

        const topY = abacusY0 + abacusLowerH + abacusUpperH - 0.008 * S;
        const topRingGeo = new THREE.TorusGeometry(L.abacusW * 0.28, 0.022 * S, 8, 20);
        const topMedallion = makeMesh('pillar_top_medallion', topRingGeo, matBronze);
        topMedallion.rotation.x = Math.PI * 0.5;
        topMedallion.position.set(0, topY + 0.006 * S, 0);
        animGroup.add(topMedallion);
        topRingGeo.dispose();

        const rivetGeo = makeRoundedBox(0.065 * S, 0.028 * S, 0.065 * S, 0.01 * S, 1, 2.5);
        let rIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                rIdx++;
                const rev = makeMesh(`pillar_abacus_rivet_${rIdx}`, rivetGeo, matBronze);
                rev.position.set(sx * (L.abacusW * 0.38), topY + 0.008 * S, sz * (L.abacusW * 0.38));
                animGroup.add(rev);
            }
        }
        rivetGeo.dispose();
    }

    if (hasIvyAndBrazier) {
        const vineY0 = L.shaftStartY + 0.06 * S;
        const vineY1 = L.shaftStartY + L.shaftH * 0.78;
        const vineGeo = wrapRibbonOnSurface(
            (y) => evalShaftRadius(y),
            vineY0,
            vineY1,
            { turns: 1.35, samples: 36, thickness: 0.032 * S, width: 0.044 * S, embed: 0.008 * S, startDeg: 35, profile: 'round' }
        );
        const ivyVine = markNamedPart(makeMesh('pillar_ivy_vine', vineGeo, matIvy));
        animGroup.add(ivyVine);

        const leafGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1 });
        for (let li = 0; li < 7; li++) {
            const t = (li + 0.5) / 7;
            const ly = vineY0 + t * (vineY1 - vineY0);
            const ang = (35 * Math.PI) / 180 + t * 1.35 * Math.PI * 2;
            const rAtY = evalShaftRadius(ly) + 0.025 * S;
            const leaf = makeMesh(`pillar_ivy_cluster_${li + 1}`, leafGeo, matIvy);
            leaf.position.set(Math.cos(ang) * rAtY, ly, Math.sin(ang) * rAtY);
            leaf.rotation.set((rand() - 0.5) * 0.4, -ang, (rand() - 0.5) * 0.4);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15 });
        const mossPatch = makeMesh('pillar_plinth_moss', mossGeo, matIvy);
        mossPatch.position.set(0.46 * S, L.plinthH + 0.06 * S, -0.46 * S);
        animGroup.add(mossPatch);
        mossGeo.dispose();

        const rSconceShaft = evalShaftRadius(L.sconceY);
        const strapGeo = new THREE.TorusGeometry(rSconceShaft + 0.005 * S, 0.024 * S, 8, 24);
        const sconceStrap = markNamedPart(makeMesh('pillar_sconce_collar', strapGeo, matBronze));
        sconceStrap.rotation.x = Math.PI * 0.5;
        sconceStrap.position.set(0, L.sconceY, 0);
        animGroup.add(sconceStrap);
        strapGeo.dispose();

        const sconceAng = -Math.PI * 0.25;
        const dirX = Math.sin(sconceAng);
        const dirZ = Math.cos(sconceAng);
        const armStart = [dirX * rSconceShaft, L.sconceY, dirZ * rSconceShaft];
        const armEnd = [dirX * (rSconceShaft + 0.24 * S), L.sconceY + 0.12 * S, dirZ * (rSconceShaft + 0.24 * S)];
        makeStrutBetween('pillar_sconce_arm', armStart, armEnd, [0.022 * S, 0.018 * S], matBronze, { parent: animGroup, embed: 0.02 * S });

        const braceStart = [dirX * rSconceShaft, L.sconceY - 0.16 * S, dirZ * rSconceShaft];
        makeStrutBetween('pillar_sconce_brace', braceStart, armEnd, 0.014 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const cupPts = [
            [0, 0],
            [0.032 * S, 0],
            [0.048 * S, 0.05 * S],
            [0.105 * S, 0.12 * S],
            [0.115 * S, 0.16 * S],
            [0.088 * S, 0.16 * S],
            [0.072 * S, 0.10 * S],
            [0, 0.10 * S]
        ];
        const sconceCup = markNamedPart(makeMesh('pillar_sconce_brazier', makeLatheProfile(cupPts, 16), matBronze));
        sconceCup.position.set(armEnd[0], armEnd[1] - 0.02 * S, armEnd[2]);
        animGroup.add(sconceCup);

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0));
        const sconceFlame = markNamedPart(makeMesh('pillar_sconce_flame', flameGeo, matFlame, false));
        sconceFlame.position.set(armEnd[0], armEnd[1] + 0.17 * S, armEnd[2]);
        sconceFlame.scale.set(0.85, 1.35, 0.85);
        animGroup.add(sconceFlame);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.sconceY, evalShaftRadius(L.sconceY) + 0.015 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, pedestal, pedCap], { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pillar_full', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}