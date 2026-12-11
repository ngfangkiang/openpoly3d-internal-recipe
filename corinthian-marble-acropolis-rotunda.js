// Asset: corinthian_marble_acropolis_rotunda | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Corinthian Marble Acropolis Rotunda — Stepped krepis, fluted Corinthian peristyle, recessed bronze cella portal, ribbed tholos dome & asymmetric tripod brazier/stele.
export const meta = {
    id: 'corinthian_marble_acropolis_rotunda',
    name: 'Corinthian Marble Acropolis Rotunda',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'rotunda', 'tholos', 'acropolis', 'corinthian', 'marble', 'greco_roman', 'temple', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_gold', options: ['pentelic_gold', 'aegean_cobalt', 'delphic_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasBraziersAndStele: { type: 'boolean', group: 'structure', default: true },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pentelic Gold Rotunda', values: { colorway: 'pentelic_gold', accentColor: '', columnCount: 8, hasBraziersAndStele: true, domeHeightRatio: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hexastyle Shrine', values: { colorway: 'delphic_terracotta', accentColor: '', columnCount: 6, hasBraziersAndStele: false, domeHeightRatio: 0.85, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Acropolis Tholos', values: { colorway: 'pentelic_gold', accentColor: '', columnCount: 12, hasBraziersAndStele: true, domeHeightRatio: 1.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Aegean Sanctuary', values: { colorway: 'aegean_cobalt', accentColor: '#FF9E2C', columnCount: 10, hasBraziersAndStele: true, domeHeightRatio: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Aegean Pavilion', values: { colorway: 'aegean_cobalt', accentColor: '#00E5FF', columnCount: 8, hasBraziersAndStele: false, domeHeightRatio: 1.15, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: [
        'athenian_bronze_tripod_brazier',
        'greek_marble_amphora_urn',
        'roman_triumphal_archway',
        'olympian_laurel_courtyard_fountain'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_gold', 'aegean_cobalt', 'delphic_terracotta'], 'pentelic_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnCount = clampInt(options.columnCount, 6, 12, 8);
    const hasBraziersAndStele = options.hasBraziersAndStele !== undefined ? Boolean(options.hasBraziersAndStele) : true;
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnCount, hasBraziersAndStele, domeHeightRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_gold: { marble: '#F3ECE0', stone: '#838890', roof: '#C99542', gold: '#D8A64A', bronze: '#4A5752', foliage: '#4B7C44', glow: '#FF9E2C' },
        aegean_cobalt: { marble: '#F4F1EA', stone: '#737B88', roof: '#2E5FA8', gold: '#D4A24C', bronze: '#3E4B52', foliage: '#457642', glow: '#FF9E2C' },
        delphic_terracotta: { marble: '#EFE4D2', stone: '#7E7872', roof: '#B85A3A', gold: '#CE9B46', bronze: '#4E4A42', foliage: '#557E40', glow: '#FFAD33' }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = 0.42 * S;
    const stepH = 0.24 * S;
    const stylobateTopY = bedrockH + stepH * 3 - 0.04 * S;
    const colH = 3.55 * S;
    const entabBaseY = stylobateTopY + colH;
    const architraveH = 0.36 * S;
    const friezeH = 0.46 * S;
    const corniceH = 0.30 * S;
    const entabTopY = entabBaseY + architraveH + friezeH + corniceH - 0.04 * S;
    const drumH = 0.48 * S;
    const domeBaseY = entabTopY + drumH - 0.03 * S;
    const domeH = 2.05 * S * domeHeightRatio;
    const domeTopY = domeBaseY + domeH;

    const L = strictLayout({
        S, columnCount, hasBraziersAndStele, domeHeightRatio,
        rBedrock: 4.55 * S, bedrockH,
        rKrepis1: 3.92 * S, rKrepis2: 3.56 * S, rStylobate: 3.22 * S, stepH, stylobateTopY,
        rColRing: 2.86 * S, rColShaft: 0.21 * S, colH,
        rCella: 1.98 * S, cellaH: colH + 0.16 * S,
        entabBaseY, architraveH, friezeH, corniceH, entabTopY,
        rArchitrave: 3.06 * S, rFrieze: 2.98 * S, rCornice: 3.36 * S,
        rDrum: 2.74 * S, drumH, domeBaseY, rDome: 2.66 * S, domeH, domeTopY,
        rLantern: 0.54 * S, lanternH: 0.68 * S, finialH: 0.88 * S
    });

    const matMarble = makeMat('mat_rotunda_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_rotunda_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_rotunda_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matGold = makeMat('mat_rotunda_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_rotunda_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFoliage = makeMat('mat_rotunda_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_rotunda_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rotunda_marble) matByName.mat_rotunda_marble.color.set(p.marble);
        if (matByName.mat_rotunda_stone) matByName.mat_rotunda_stone.color.set(p.stone);
        if (matByName.mat_rotunda_roof) matByName.mat_rotunda_roof.color.set(p.roof);
        if (matByName.mat_rotunda_gold) matByName.mat_rotunda_gold.color.set(p.gold);
        if (matByName.mat_rotunda_bronze) matByName.mat_rotunda_bronze.color.set(p.bronze);
        if (matByName.mat_rotunda_hearth_glow) {
            matByName.mat_rotunda_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_rotunda_hearth_glow, g, 0.28);
            setNightEmissive(matByName.mat_rotunda_hearth_glow, g, 1.55);
        }
    });

    const ringSeg = lodSeg(24, 16);
    const colSeg = lodSeg(12, 8);

    // 1. Acropolis Bedrock Plinth & 3-Tier Circular Crepidoma (Watertight Lathes, Stepped >= 0.34*S)
    const bedrockGeo = makeLatheProfile([
        [0, 0], [L.rBedrock, 0], [L.rBedrock, L.bedrockH * 0.72],
        [L.rBedrock - 0.18 * S, L.bedrockH], [0, L.bedrockH]
    ], ringSeg);
    const bedrock = markNamedPart(makeMesh('rotunda_bedrock_plinth', bedrockGeo, matStone));
    animGroup.add(bedrock);

    const krepis1Geo = makeLatheProfile([
        [0, L.bedrockH - 0.02 * S], [L.rKrepis1, L.bedrockH - 0.02 * S],
        [L.rKrepis1, L.bedrockH + L.stepH * 0.85], [L.rKrepis1 - 0.04 * S, L.bedrockH + L.stepH],
        [0, L.bedrockH + L.stepH]
    ], ringSeg);
    const krepis1 = markNamedPart(makeMesh('rotunda_krepis_tier1', krepis1Geo, matMarble));
    animGroup.add(krepis1);

    const yK2 = L.bedrockH + L.stepH - 0.015 * S;
    const krepis2Geo = makeLatheProfile([
        [0, yK2], [L.rKrepis2, yK2], [L.rKrepis2, yK2 + L.stepH * 0.85],
        [L.rKrepis2 - 0.04 * S, yK2 + L.stepH], [0, yK2 + L.stepH]
    ], ringSeg);
    const krepis2 = markNamedPart(makeMesh('rotunda_krepis_tier2', krepis2Geo, matMarble));
    animGroup.add(krepis2);

    const ySty = yK2 + L.stepH - 0.015 * S;
    const stylobateGeo = makeLatheProfile([
        [0, ySty], [L.rStylobate + 0.03 * S, ySty], [L.rStylobate + 0.03 * S, ySty + L.stepH * 0.82],
        [L.rStylobate - 0.03 * S, ySty + L.stepH], [0, ySty + L.stepH]
    ], ringSeg);
    const stylobate = markNamedPart(makeMesh('rotunda_stylobate_deck', stylobateGeo, matMarble));
    animGroup.add(stylobate);

    // Front Approach Staircase (+Z) with Twin Cheek Walls
    const stairW = 1.92 * S;
    for (let si = 0; si < 4; si++) {
        const treadH = (L.stylobateTopY - L.bedrockH * 0.65) * ((4 - si) / 4);
        const treadD = 0.34 * S;
        const treadZ = L.rStylobate + 0.14 * S + si * 0.30 * S;
        const tread = makeMesh(`rotunda_front_step_${si + 1}`, makeRoundedBox(stairW - si * 0.02 * S, treadH, treadD, 0.03 * S, 1, 2.5), matMarble);
        tread.position.set(0, L.bedrockH * 0.65 + treadH * 0.5, treadZ);
        animGroup.add(tread);
    }
    const cheekPts = [[-0.08 * S, 0], [1.26 * S, 0], [1.26 * S, 0.34 * S], [0.06 * S, L.stylobateTopY - L.bedrockH * 0.65 + 0.18 * S], [-0.08 * S, L.stylobateTopY - L.bedrockH * 0.65 + 0.18 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.24 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`rotunda_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matMarble);
        cheek.position.set(sgn * (stairW * 0.5 + 0.14 * S), L.bedrockH * 0.65, L.rStylobate + 0.02 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Inner Cella Sanctuary Drum, Recessed Bronze Portal (+Z) & 3 Back/Side Niches with Urns
    const cellaGeo = makeLatheProfile([
        [0, L.stylobateTopY - 0.04 * S], [L.rCella + 0.10 * S, L.stylobateTopY - 0.04 * S],
        [L.rCella + 0.10 * S, L.stylobateTopY + 0.34 * S], [L.rCella + 0.02 * S, L.stylobateTopY + 0.42 * S],
        [L.rCella, L.stylobateTopY + 0.46 * S], [L.rCella * 0.96, L.stylobateTopY + L.cellaH - 0.18 * S],
        [L.rCella * 1.03, L.stylobateTopY + L.cellaH - 0.12 * S], [L.rCella * 1.03, L.stylobateTopY + L.cellaH],
        [0, L.stylobateTopY + L.cellaH]
    ], ringSeg);
    const cellaDrum = markNamedPart(makeMesh('rotunda_cella_sanctuary', cellaGeo, matMarble));
    animGroup.add(cellaDrum);

    const portalFrame = markNamedPart(makeMesh('rotunda_cella_portal', makeRecessedPanel(1.38 * S, 2.38 * S, 0.42 * S, 0.16 * S, 0.24 * S, 0.025 * S), matMarble));
    portalFrame.position.set(0, L.stylobateTopY + 1.18 * S, L.rCella + 0.08 * S);
    animGroup.add(portalFrame);

    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`rotunda_bronze_door_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 2.02 * S, 0.08 * S, 0.015 * S, 1, 2.5)), matBronze);
        leaf.position.set(sgn * 0.25 * S, L.stylobateTopY + 1.15 * S, L.rCella + 0.11 * S);
        animGroup.add(leaf);
        const boss = makeMesh(`rotunda_door_boss_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.055 * S, 8, 6), matGold);
        boss.position.set(sgn * 0.14 * S, L.stylobateTopY + 1.12 * S, L.rCella + 0.16 * S);
        animGroup.add(boss);
    }
    const portalGlow = makeMesh('rotunda_portal_hearth_slit', makeRoundedBox(0.96 * S, 0.20 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlow, false);
    portalGlow.position.set(0, L.stylobateTopY + 2.12 * S, L.rCella + 0.12 * S);
    animGroup.add(portalGlow);

    const pedimentPts = [[-0.86 * S, 0], [0.86 * S, 0], [0, 0.42 * S]];
    const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedimentPts, 0.44 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    const portalPediment = markNamedPart(makeMesh('rotunda_portal_pediment', pedimentGeo, matMarble));
    portalPediment.position.set(0, L.stylobateTopY + 2.38 * S, L.rCella + 0.12 * S);
    animGroup.add(portalPediment);
    pedimentGeo.dispose();

    const matFriezePlaque = makeCanvasDecal('mat_rotunda_frieze_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.marble;
        ctx2d.lineWidth = 4;
        for (let mx = 28; mx < w - 44; mx += 32) {
            ctx2d.strokeRect(mx, 22, 18, 14);
            ctx2d.strokeRect(mx, h - 36, 18, 14);
        }
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ACROPOLIS', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.25, dayEmissive: pal.gold, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.45 });
    mountSurfaceDecal('rotunda_portal_lintel_plaque', portalFrame, matFriezePlaque, [1.14 * S, 0.30 * S], {
        face: '+z', offsetUV: [0, 0.96 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const nicheGeo = makeRecessedPanel(0.76 * S, 1.48 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S);
    const urnGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0.16 * S, 0.28 * S],
        [0.14 * S, 0.46 * S], [0.07 * S, 0.56 * S], [0.11 * S, 0.64 * S], [0, 0.64 * S]
    ], 10);
    for (const [ni, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const nx = Math.sin(ang) * (L.rCella + 0.03 * S);
        const nz = Math.cos(ang) * (L.rCella + 0.03 * S);
        const niche = makeMesh(`rotunda_cella_niche_${ni}`, nicheGeo, matMarble);
        niche.position.set(nx, L.stylobateTopY + 1.52 * S, nz);
        niche.rotation.y = ang;
        animGroup.add(niche);
        const urn = makeMesh(`rotunda_niche_urn_${ni}`, urnGeo, matGold);
        urn.position.set(Math.sin(ang) * (L.rCella + 0.06 * S), L.stylobateTopY + 0.90 * S, Math.cos(ang) * (L.rCella + 0.06 * S));
        animGroup.add(urn);
    }
    nicheGeo.dispose();

    // 3. Peristyle Corinthian Colonnade (6..12 Columns, Offset so +Z Front Bay Stays Wide Open)
    const plinthPadGeo = makeRoundedBox(0.58 * S, 0.14 * S, 0.58 * S, 0.025 * S, 1, 2.5);
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rColShaft * 1.38, 0], [L.rColShaft * 1.38, 0.08 * S], [L.rColShaft * 1.24, 0.14 * S],
        [L.rColShaft * 1.32, 0.20 * S], [L.rColShaft * 1.06, 0.28 * S],
        [L.rColShaft, 0.34 * S], [L.rColShaft * 1.02, L.colH * 0.36],
        [L.rColShaft * 0.88, L.colH - 0.64 * S], [L.rColShaft * 0.96, L.colH - 0.58 * S],
        [0, L.colH - 0.58 * S]
    ], colSeg);
    const capGeo = makeLatheProfile([
        [0, L.colH - 0.60 * S], [L.rColShaft * 0.94, L.colH - 0.60 * S],
        [L.rColShaft * 1.30, L.colH - 0.42 * S], [L.rColShaft * 1.18, L.colH - 0.36 * S],
        [L.rColShaft * 1.48, L.colH - 0.16 * S], [L.rColShaft * 1.36, L.colH - 0.10 * S],
        [0, L.colH - 0.10 * S]
    ], colSeg);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.12 * S, 0.62 * S, 0.025 * S, 1, 2.5));
    const rosetteGeo = new THREE.CylinderGeometry(0.11 * S, 0.11 * S, 0.06 * S, 8);
    rosetteGeo.rotateX(Math.PI * 0.5);

    for (let ci = 0; ci < L.columnCount; ci++) {
        const ang = ((ci + 0.5) / L.columnCount) * Math.PI * 2;
        const cx = Math.sin(ang) * L.rColRing;
        const cz = Math.cos(ang) * L.rColRing;

        const pad = makeMesh(`corinthian_plinth_${ci + 1}`, plinthPadGeo, matMarble);
        pad.position.set(cx, L.stylobateTopY + 0.05 * S, cz);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const shaft = makeMesh(`corinthian_shaft_${ci + 1}`, shaftGeo, matMarble);
        shaft.position.set(cx, L.stylobateTopY + 0.10 * S, cz);
        animGroup.add(shaft);

        const cap = makeMesh(`corinthian_capital_${ci + 1}`, capGeo, matGold);
        cap.position.set(cx, L.stylobateTopY + 0.10 * S, cz);
        animGroup.add(cap);

        const abacus = makeMesh(`corinthian_abacus_${ci + 1}`, abacusGeo, matMarble);
        abacus.position.set(cx, L.stylobateTopY + L.colH - 0.04 * S, cz);
        abacus.rotation.y = ang;
        animGroup.add(abacus);

        const ros = makeMesh(`frieze_rosette_${ci + 1}`, rosetteGeo, matGold);
        ros.position.set(Math.sin(ang) * (L.rFrieze + 0.03 * S), L.entabBaseY + L.architraveH + L.friezeH * 0.5, Math.cos(ang) * (L.rFrieze + 0.03 * S));
        ros.rotation.y = ang;
        animGroup.add(ros);
    }
    plinthPadGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); abacusGeo.dispose(); rosetteGeo.dispose();

    // 4. Stepped Circular Entablature (Architrave, Frieze, Projecting Cornice)
    const archGeo = makeLatheProfile([
        [0, L.entabBaseY - 0.02 * S], [L.rArchitrave - 0.06 * S, L.entabBaseY - 0.02 * S],
        [L.rArchitrave - 0.06 * S, L.entabBaseY + L.architraveH * 0.65],
        [L.rArchitrave + 0.02 * S, L.entabBaseY + L.architraveH * 0.72],
        [L.rArchitrave + 0.02 * S, L.entabBaseY + L.architraveH], [0, L.entabBaseY + L.architraveH]
    ], ringSeg);
    const architrave = markNamedPart(makeMesh('rotunda_architrave_ring', archGeo, matMarble));
    animGroup.add(architrave);

    const yFrieze = L.entabBaseY + L.architraveH - 0.015 * S;
    const friezeGeo = makeLatheProfile([
        [0, yFrieze], [L.rFrieze, yFrieze], [L.rFrieze, yFrieze + L.friezeH], [0, yFrieze + L.friezeH]
    ], ringSeg);
    const friezeRing = markNamedPart(makeMesh('rotunda_frieze_ring', friezeGeo, matStone));
    animGroup.add(friezeRing);

    const yCornice = yFrieze + L.friezeH - 0.015 * S;
    const corniceGeo = makeLatheProfile([
        [0, yCornice], [L.rFrieze + 0.08 * S, yCornice],
        [L.rCornice, yCornice + L.corniceH * 0.58], [L.rCornice, yCornice + L.corniceH * 0.88],
        [L.rCornice - 0.14 * S, yCornice + L.corniceH], [0, yCornice + L.corniceH]
    ], ringSeg);
    const corniceRing = markNamedPart(makeMesh('rotunda_cornice_ring', corniceGeo, matMarble));
    animGroup.add(corniceRing);

    // 5. Tholos Dome Drum, Ribbed Classical Dome, Glowing Oculus Lantern & Acroterion Finial
    const drumGeo = makeLatheProfile([
        [0, L.entabTopY - 0.02 * S], [L.rDrum, L.entabTopY - 0.02 * S],
        [L.rDrum, L.entabTopY + L.drumH * 0.82], [L.rDrum + 0.06 * S, L.entabTopY + L.drumH],
        [0, L.entabTopY + L.drumH]
    ], ringSeg);
    const domeDrum = markNamedPart(makeMesh('rotunda_dome_drum', drumGeo, matMarble));
    animGroup.add(domeDrum);

    const domeProf = [[0, L.domeBaseY]];
    const domeSteps = 8;
    for (let di = 0; di <= domeSteps; di++) {
        const u = di / domeSteps;
        const theta = u * Math.PI * 0.48;
        const dr = Math.max(L.rLantern * 0.85, Math.cos(theta) * L.rDome);
        const dy = L.domeBaseY + Math.sin(theta) * L.domeH;
        domeProf.push([dr, dy]);
    }
    domeProf.push([0, L.domeTopY]);
    const domeGeo = makeLatheProfile(domeProf, ringSeg);
    const domeShell = markNamedPart(makeMesh('rotunda_tholos_dome', domeGeo, matRoof));
    animGroup.add(domeShell);

    const ribCount = 8;
    for (let ri = 0; ri < ribCount; ri++) {
        const ang = (ri / ribCount) * Math.PI * 2;
        const ribPts = [];
        for (let si = 0; si <= 6; si++) {
            const u = si / 6;
            const theta = u * Math.PI * 0.46;
            const rr = Math.max(L.rLantern * 0.90, Math.cos(theta) * L.rDome) + 0.03 * S;
            const ry = L.domeBaseY + Math.sin(theta) * L.domeH + 0.02 * S;
            ribPts.push([Math.sin(ang) * rr, ry, Math.cos(ang) * rr]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.065 * S, 0.055 * S, 0.042 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`rotunda_dome_rib_${ri + 1}`, ribGeo, matGold));
        ribGeo.dispose();
    }

    const lanternBaseY = L.domeTopY - 0.06 * S;
    const lanternCore = makeMesh('rotunda_lantern_glow_core', new THREE.CylinderGeometry(L.rLantern * 0.66, L.rLantern * 0.70, L.lanternH * 0.72, 10), matGlow, false);
    lanternCore.position.set(0, lanternBaseY + L.lanternH * 0.42, 0);
    animGroup.add(lanternCore);

    const lanternCapGeo = makeLatheProfile([
        [0, lanternBaseY + L.lanternH * 0.72], [L.rLantern * 1.15, lanternBaseY + L.lanternH * 0.72],
        [L.rLantern * 1.05, lanternBaseY + L.lanternH * 0.92], [L.rLantern * 0.42, lanternBaseY + L.lanternH * 1.18],
        [0, lanternBaseY + L.lanternH * 1.18]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('rotunda_lantern_cupola', lanternCapGeo, matMarble));
    animGroup.add(lanternCap);

    const lanternPostGeo = new THREE.CylinderGeometry(0.045 * S, 0.052 * S, L.lanternH * 0.78, 6);
    for (let pi = 0; pi < 6; pi++) {
        const ang = (pi / 6) * Math.PI * 2;
        const post = makeMesh(`rotunda_lantern_post_${pi + 1}`, lanternPostGeo, matMarble);
        post.position.set(Math.sin(ang) * L.rLantern * 0.86, lanternBaseY + L.lanternH * 0.38, Math.cos(ang) * L.rLantern * 0.86);
        animGroup.add(post);
    }
    lanternPostGeo.dispose();

    const finBaseY = lanternBaseY + L.lanternH * 1.14;
    const finialGeo = makeLatheProfile([
        [0, finBaseY], [0.18 * S, finBaseY], [0.10 * S, finBaseY + 0.16 * S],
        [0.24 * S, finBaseY + 0.34 * S], [0.09 * S, finBaseY + 0.52 * S],
        [0.14 * S, finBaseY + 0.64 * S], [0.02 * S, finBaseY + L.finialH], [0, finBaseY + L.finialH]
    ], 10);
    const finial = markNamedPart(makeMesh('rotunda_acroterion_finial', finialGeo, matGold));
    animGroup.add(finial);

    // 6. Hero Asymmetric Accents: Bronze Tripod Brazier (+X,+Z), Votive Stele & Laurel Planter (-X,+Z), Rear Amphora (+X,-Z)
    if (L.hasBraziersAndStele) {
        const brazX = 2.68 * S, brazZ = 2.95 * S;
        const brazPad = markNamedPart(makeMesh('rotunda_brazier_pedestal', makeRoundedBox(0.92 * S, 0.26 * S, 0.92 * S, 0.04 * S, 1, 2.5), matMarble));
        brazPad.position.set(brazX, L.bedrockH + 0.11 * S, brazZ);
        animGroup.add(brazPad);

        const bowlY = L.bedrockH + 1.05 * S;
        for (let li = 0; li < 3; li++) {
            const ang = (li / 3) * Math.PI * 2 + Math.PI / 6;
            makeStrutBetween(
                `rotunda_tripod_leg_${li + 1}`,
                [brazX + Math.sin(ang) * 0.30 * S, L.bedrockH + 0.22 * S, brazZ + Math.cos(ang) * 0.30 * S],
                [brazX + Math.sin(ang) * 0.24 * S, bowlY + 0.04 * S, brazZ + Math.cos(ang) * 0.24 * S],
                [0.036 * S, 0.028 * S], matBronze, { parent: animGroup, embed: 0.03 * S }
            );
        }
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.40 * S, 0.14 * S], [0.46 * S, 0.28 * S],
            [0.38 * S, 0.30 * S], [0.30 * S, 0.14 * S], [0, 0.10 * S]
        ], 12);
        const brazBowl = markNamedPart(makeMesh('rotunda_tripod_bowl', bowlGeo, matBronze));
        brazBowl.position.set(brazX, bowlY, brazZ);
        animGroup.add(brazBowl);

        const ember = makeMesh('rotunda_brazier_flame_core', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 1.35, scaleZ: 1.05 }), matGlow, false);
        ember.position.set(brazX, bowlY + 0.32 * S, brazZ);
        animGroup.add(ember);

        // Front-Right Votive Marble Stele + 512px Greek Inscription + Potted Laurel Shrub
        const steleX = -2.72 * S, steleZ = 2.86 * S;
        const steleBase = makeMesh('rotunda_stele_plinth', makeRoundedBox(0.86 * S, 0.24 * S, 0.56 * S, 0.04 * S, 1, 2.5), matStone);
        steleBase.position.set(steleX, L.bedrockH + 0.10 * S, steleZ);
        steleBase.rotation.y = -0.32;
        animGroup.add(steleBase);

        const steleBody = markNamedPart(makeMesh('rotunda_votive_stele', makeRoundedBox(0.68 * S, 1.34 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.90), matMarble));
        steleBody.position.set(steleX, L.bedrockH + 0.86 * S, steleZ);
        steleBody.rotation.y = -0.32;
        animGroup.add(steleBody);

        const matSteleDecal = makeCanvasDecal('mat_rotunda_stele_tablet', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8DFCF';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#4B463E';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ATHENA', w * 0.5, 92, w - 64);
            ctx2d.fillStyle = pal.roof;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.48, 52, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.gold;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.48, 30, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#524B42';
            for (let li = 0; li < 4; li++) {
                ctx2d.fillRect(68, h * 0.70 + li * 26, w - 136, 10);
            }
        }, { width: 256, height: 384, roughness: 0.76, metalness: 0.04 });
        mountSurfaceDecal('rotunda_stele_inscription', steleBody, matSteleDecal, [0.46 * S, 0.88 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const potX = -3.45 * S, potZ = 1.85 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.42 * S, 0.36 * S], [0.46 * S, 0.46 * S],
            [0.36 * S, 0.46 * S], [0.32 * S, 0.34 * S], [0, 0.34 * S]
        ], 12);
        const planter = markNamedPart(makeMesh('rotunda_laurel_planter', potGeo, matRoof));
        planter.position.set(potX, L.bedrockH - 0.02 * S, potZ);
        animGroup.add(planter);

        const bush1 = makeMesh('rotunda_laurel_canopy_1', makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1 }), matFoliage);
        bush1.position.set(potX, L.bedrockH + 0.74 * S, potZ);
        const bush2 = makeMesh('rotunda_laurel_canopy_2', makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 }), matFoliage);
        bush2.position.set(potX + 0.14 * S, L.bedrockH + 1.08 * S, potZ - 0.08 * S);
        animGroup.add(bush1, bush2);

        const rearUrn = makeMesh('rotunda_rear_amphora', urnGeo, matRoof);
        rearUrn.scale.set(1.35, 1.35, 1.35);
        rearUrn.position.set(2.55 * S, L.bedrockH - 0.02 * S, -2.85 * S);
        animGroup.add(rearUrn);
    }
    urnGeo.dispose();

    // 7. Standard Architectural Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.stylobateTopY, L.rKrepis1 + 0.55 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, finBaseY + L.finialH + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.stylobateTopY + 0.04 * S, L.rCella + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([bedrock, krepis1, krepis2, stylobate], { name: 'col_rotunda_krepis', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cellaDrum, architrave, corniceRing], { name: 'col_rotunda_colonnade', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([domeShell, lanternCap, finial], { name: 'col_rotunda_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}