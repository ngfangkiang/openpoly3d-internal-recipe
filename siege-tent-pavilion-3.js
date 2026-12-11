// Asset: siege_tent_pavilion | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Medieval command siege pavilion with sweeping striped canopy, recessed entrance awning, guy-ropes, and asymmetric war-camp gear.
// Rig: static_diorama (anim_root + skinned fluttering spire pennon & optional war standard banner).

export const meta = {
    id: 'siege_tent_pavilion',
    name: 'Siege Tent Pavilion',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['building', 'tent', 'pavilion', 'siege', 'medieval', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_azure', 'iron_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_spire', options: ['tiered_spire', 'peaked_dome'] },
        hasCommandCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson War Pavilion', values: { colorway: 'crimson_gold', accentColor: '', footprintWidth: 4.4, roofStyle: 'tiered_spire', hasCommandCampGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Field Tent', values: { colorway: 'iron_olive', accentColor: '', footprintWidth: 3.6, roofStyle: 'peaked_dome', hasCommandCampGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Siege Command', values: { colorway: 'royal_azure', accentColor: '', footprintWidth: 5.2, roofStyle: 'tiered_spire', hasCommandCampGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Camp', values: { colorway: 'crimson_gold', accentColor: '#FF9E2C', footprintWidth: 4.8, roofStyle: 'peaked_dome', hasCommandCampGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Outpost Tent', values: { colorway: 'royal_azure', accentColor: '#FFBE42', footprintWidth: 4.0, roofStyle: 'tiered_spire', hasCommandCampGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_weapon_rack', 'camp_war_table', 'heraldic_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_azure', 'iron_olive'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 5.2, 4.4);
    const roofStyle = pick(options.roofStyle, ['tiered_spire', 'peaked_dome'], 'tiered_spire');
    const hasCommandCampGear = options.hasCommandCampGear !== undefined ? Boolean(options.hasCommandCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCommandCampGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { canvas: '#B8333E', cream: '#EFE2C8', timber: '#7A4E2A', leather: '#4E311C', earth: '#7A746A', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        royal_azure: { canvas: '#2B5EA8', cream: '#F2E9D8', timber: '#6E4726', leather: '#473020', earth: '#75787E', brass: '#DFB154', iron: '#39404A', glow: '#FFAA3B' },
        iron_olive: { canvas: '#4A6340', cream: '#E6DEC9', timber: '#5E3D22', leather: '#422C1B', earth: '#6E695E', brass: '#C89B4B', iron: '#353B42', glow: '#FF9828' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tentDVal = footprintWidth * 0.84;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: (tentDVal + 1.65) * S,
        deckW: (footprintWidth + 0.36) * S,
        deckH: 0.10 * S,
        deckD: (tentDVal + 0.42) * S,
        tentW: footprintWidth * S,
        tentH: 2.15 * S,
        tentD: tentDVal * S,
        wallTaper: 0.93,
        roofRx: (footprintWidth * 0.5 + 0.38) * S,
        roofRz: (tentDVal * 0.5 + 0.38) * S,
        roofH: (roofStyle === 'tiered_spire' ? 1.85 : 1.58) * S,
        eavesOverhang: 0.34 * S,
        deckTopY: (0.22 + 0.10 - 0.015) * S,
        wallBaseY: (0.22 + 0.10 - 0.03) * S,
        roofBaseY: (0.22 + 0.10 - 0.03 + 2.15 - 0.08) * S,
        porchDepth: 0.88 * S,
        porchWidth: 1.68 * S
    });

    const matCanvas = makeMat('mat_pavilion_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matCream = makeMat('mat_pavilion_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_pavilion_interior', 'secondary_trim', {
        color: '#2A231F', roughness: 0.90, metalness: 0.02
    });
    const matTimber = makeMat('mat_pavilion_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matLeather = makeMat('mat_pavilion_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matEarth = makeMat('mat_pavilion_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02
    });
    const matBrass = makeMat('mat_pavilion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pavilion_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRope = makeMat('mat_pavilion_rope', 'cloth_accent', {
        color: '#C9B182', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_pavilion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_pavilion_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.canvas, primaryColor: pal.brass, accentColor: pal.cream
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavilion_canvas) matByName.mat_pavilion_canvas.color.set(p.canvas);
        if (matByName.mat_pavilion_cream) matByName.mat_pavilion_cream.color.set(p.cream);
        if (matByName.mat_pavilion_timber) matByName.mat_pavilion_timber.color.set(p.timber);
        if (matByName.mat_pavilion_brass) matByName.mat_pavilion_brass.color.set(p.brass);
        if (matByName.mat_pavilion_glow) {
            matByName.mat_pavilion_glow.color.set(g);
            setDayEmissive(matByName.mat_pavilion_glow, g, 0.26);
            setNightEmissive(matByName.mat_pavilion_glow, g, 1.55);
        }
    });

    // 1. Compacted Earth Plinth & Raised Timber Platform
    const plinth = markNamedPart(makeMesh(
        'pavilion_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const timberDeck = markNamedPart(makeMesh(
        'pavilion_timber_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)),
        matTimber
    ));
    timberDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(timberDeck);

    // 2. Primary Tapered Pavilion Canvas Body & Ground Hem Skirt
    const wallMesh = markNamedPart(makeMesh(
        'pavilion_canvas_walls',
        makeRoundedBox(L.tentW, L.tentH, L.tentD, 0.26 * S, 3, 2.35, L.wallTaper),
        matCanvas
    ));
    wallMesh.position.set(0, L.wallBaseY + L.tentH * 0.5, 0);
    animGroup.add(wallMesh);

    const hemSkirt = makeMesh(
        'pavilion_mud_skirt',
        makeRoundedBox(L.tentW + 0.08 * S, 0.24 * S, L.tentD + 0.08 * S, 0.08 * S, 2, 2.4, 0.96),
        matLeather
    );
    hemSkirt.position.set(0, L.wallBaseY + 0.12 * S, 0);
    animGroup.add(hemSkirt);

    // Eaves Leather Cinch Band & Scalloped Valance Tabs
    const topW = L.tentW * L.wallTaper;
    const topD = L.tentD * L.wallTaper;
    const eaveBand = makeMesh(
        'pavilion_eave_band',
        makeRoundedBox(topW + 0.14 * S, 0.16 * S, topD + 0.14 * S, 0.05 * S, 2, 2.45),
        matLeather
    );
    eaveBand.position.set(0, L.roofBaseY + 0.02 * S, 0);
    animGroup.add(eaveBand);

    const tabGeo = makeRoundedBox(0.38 * S, 0.30 * S, 0.05 * S, 0.02 * S, 1, 2.3, 0.85);
    const tabsX = Math.max(4, Math.round(topW / (0.58 * S)));
    const tabsZ = Math.max(3, Math.round(topD / (0.62 * S)));
    for (const sz of [-1, 1]) {
        for (let i = 0; i < tabsX; i++) {
            const u = (i + 0.5) / tabsX - 0.5;
            const tx = u * (topW - 0.34 * S);
            if (sz > 0 && Math.abs(tx) < L.porchWidth * 0.44) continue;
            const tab = makeMesh(`valance_fb_${sz > 0 ? 'f' : 'b'}_${i}`, tabGeo, i % 2 === 0 ? matCream : matCanvas);
            tab.position.set(tx, L.roofBaseY - 0.12 * S, sz * (topD * 0.5 + 0.085 * S));
            tab.rotation.x = sz * -0.10;
            animGroup.add(tab);
        }
    }
    for (const sx of [-1, 1]) {
        for (let i = 0; i < tabsZ; i++) {
            const u = (i + 0.5) / tabsZ - 0.5;
            const tz = u * (topD - 0.34 * S);
            const tab = makeMesh(`valance_lr_${sx > 0 ? 'l' : 'r'}_${i}`, tabGeo, i % 2 === 0 ? matCream : matCanvas);
            tab.position.set(sx * (topW * 0.5 + 0.085 * S), L.roofBaseY - 0.12 * S, tz);
            tab.rotation.y = sx * Math.PI * 0.5;
            tab.rotation.x = -0.10;
            animGroup.add(tab);
        }
    }
    tabGeo.dispose();

    // 3. Sweeping Concave Pavilion Canopy Roof + Sewn Tension Ribs + Spire
    const roofSegs = lodSeg(24, 16);
    const roofPts = [[0, 0]];
    const profileSteps = 8;
    const evalRoofProfile = (t) => {
        const sag = Math.sin(t * Math.PI) * 0.14;
        const r = Math.max(0.02, (1 - t * 0.92) - sag);
        const y = t * L.roofH;
        return [r, y];
    };
    roofPts.push([1.0, 0]);
    for (let i = 1; i <= profileSteps; i++) {
        const t = i / profileSteps;
        const [rn, yn] = evalRoofProfile(t);
        roofPts.push([rn, yn]);
    }
    roofPts.push([0, L.roofH]);

    const roofGeo = makeLatheProfile(roofPts, roofSegs, [L.roofRx, 1, L.roofRz], 32);
    const roofMesh = markNamedPart(makeMesh('pavilion_sweeping_roof', roofGeo, matCanvas));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ribCount = 8;
    const rRib = 0.042 * S;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 8;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const [rn, yn] = evalRoofProfile(t);
            const radPad = 0.018 * S;
            pts.push([ca * (rn * L.roofRx + radPad), L.roofBaseY + yn + 0.015 * S, sa * (rn * L.roofRz + radPad)]);
        }
        const ribGeo = makeTaperedTube(pts, [rRib * 1.15, rRib * 0.95, rRib * 0.72], 8, 6, { profile: 'd_trim' });
        const rib = makeMesh(`roof_canvas_rib_${i}`, ribGeo, i % 2 === 0 ? matCream : matLeather);
        animGroup.add(rib);
    }

    // Roof Crown & Spire Finial (Structure Knob: roofStyle)
    const apexY = L.roofBaseY + L.roofH;
    let spireTopY = apexY + 0.95 * S;
    if (roofStyle === 'tiered_spire') {
        const lanternCollar = markNamedPart(makeMesh(
            'pavilion_vent_lantern',
            makeLatheProfile([[0, 0], [0.46 * S, 0], [0.44 * S, 0.26 * S], [0, 0.26 * S]], lodSeg(16, 10)),
            matGlow,
            false
        ));
        lanternCollar.position.set(0, apexY - 0.06 * S, 0);
        animGroup.add(lanternCollar);

        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const rx = Math.cos(a) * 0.45 * S, rz = Math.sin(a) * 0.45 * S;
            makeStrutBetween(`lantern_strut_${i}`, [rx, apexY - 0.08 * S, rz], [rx, apexY + 0.24 * S, rz], 0.025 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        }

        const capPts = [[0, 0], [0.76 * S, 0], [0.52 * S, 0.20 * S], [0.24 * S, 0.44 * S], [0.08 * S, 0.62 * S], [0, 0.64 * S]];
        const upperCap = markNamedPart(makeMesh('pavilion_upper_tier_cap', makeLatheProfile(capPts, lodSeg(18, 12)), matCream));
        upperCap.position.set(0, apexY + 0.18 * S, 0);
        animGroup.add(upperCap);

        const finialPts = [[0, 0], [0.15 * S, 0.05 * S], [0.18 * S, 0.18 * S], [0.09 * S, 0.30 * S], [0.04 * S, 0.82 * S], [0, 0.96 * S]];
        const finial = markNamedPart(makeMesh('pavilion_brass_finial', makeLatheProfile(finialPts, lodSeg(14, 10)), matBrass));
        finial.position.set(0, apexY + 0.78 * S, 0);
        animGroup.add(finial);
        spireTopY = apexY + 1.72 * S;
    } else {
        const domeCapPts = [[0, 0], [0.68 * S, 0], [0.62 * S, 0.16 * S], [0.40 * S, 0.34 * S], [0.16 * S, 0.44 * S], [0, 0.46 * S]];
        const domeCap = markNamedPart(makeMesh('pavilion_dome_crown', makeLatheProfile(domeCapPts, lodSeg(18, 12)), matBrass));
        domeCap.position.set(0, apexY - 0.06 * S, 0);
        animGroup.add(domeCap);

        const pikePts = [[0, 0], [0.06 * S, 0], [0.045 * S, 0.68 * S], [0.085 * S, 0.78 * S], [0, 1.02 * S]];
        const pike = markNamedPart(makeMesh('pavilion_iron_pike', makeLatheProfile(pikePts, lodSeg(12, 8)), matIron));
        pike.position.set(0, apexY + 0.36 * S, 0);
        animGroup.add(pike);
        spireTopY = apexY + 1.36 * S;
    }

    // Skinned Fluttering Top Spire Pennon
    const pennonLen = 1.05 * S;
    const pennonGeo = makeSubdividedSheet(pennonLen, 0.28 * S, 0.016 * S, {
        segX: 8, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.32,
        curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    pennonGeo.rotateZ(-Math.PI * 0.5);
    pennonGeo.translate(0.03 * S, spireTopY - 0.14 * S, 0);
    const spirePennon = bindAutoSkinByAxis('pavilion_spire_pennon', pennonGeo, matCanvas, {
        boneCount: 3, bonePrefix: 'flag_spire', axis: 'x', pinRoot: true, parent: animGroup, ignoreGroundAlign: true
    });
    spirePennon.mesh.receiveShadow = false;

    // 4. Front Recessed Entrance Vestibule, Awning Porch & Tie-Back Drapes (+Z)
    const entryZ = L.tentD * 0.5;
    const vestibule = markNamedPart(makeMesh(
        'pavilion_entry_vestibule',
        makeRecessedPanel(1.38 * S, 1.82 * S, 0.34 * S, 0.14 * S, 0.24 * S, 0.03 * S),
        matTimber
    ));
    vestibule.position.set(0, L.wallBaseY + 0.91 * S, entryZ + 0.04 * S);
    animGroup.add(vestibule);

    const interiorBack = makeMesh(
        'pavilion_interior_shadow',
        makeRoundedBox(1.06 * S, 1.54 * S, 0.06 * S, 0.01 * S, 1, 2.5),
        matInterior,
        false
    );
    interiorBack.position.set(0, L.wallBaseY + 0.90 * S, entryZ - 0.02 * S);
    animGroup.add(interiorBack);

    const entryLantern = makeMesh(
        'pavilion_entry_lantern',
        makeLatheProfile([[0, 0], [0.11 * S, 0.05 * S], [0.13 * S, 0.18 * S], [0.08 * S, 0.28 * S], [0, 0.30 * S]], 10),
        matGlow,
        false
    );
    entryLantern.position.set(0, L.wallBaseY + 1.46 * S, entryZ + 0.16 * S);
    animGroup.add(entryLantern);

    const porchAwning = markNamedPart(makeMesh(
        'pavilion_porch_awning',
        makeRoundedBox(L.porchWidth, 0.12 * S, L.porchDepth, 0.035 * S, 2, 2.4),
        matCream
    ));
    porchAwning.position.set(0, L.wallBaseY + 1.98 * S, entryZ + L.porchDepth * 0.44);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    const awningTrim = makeMesh(
        'pavilion_awning_stripe',
        makeRoundedBox(L.porchWidth * 0.46, 0.04 * S, L.porchDepth - 0.04 * S, 0.015 * S, 1, 2.5),
        matCanvas
    );
    awningTrim.position.set(0, L.wallBaseY + 2.045 * S, entryZ + L.porchDepth * 0.44);
    awningTrim.rotation.x = 0.24;
    animGroup.add(awningTrim);

    const rPorchPole = 0.055 * S;
    const porchPolePts = [[0, 0], [rPorchPole * 1.35, 0], [rPorchPole, 0.12 * S], [rPorchPole * 0.9, 1.92 * S], [rPorchPole * 1.3, 2.04 * S], [0, 2.24 * S]];
    const porchPoleGeo = makeLatheProfile(porchPolePts, lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.porchWidth * 0.44);
        const pz = entryZ + L.porchDepth * 0.78;
        const pole = makeMesh(`porch_lance_${sgn > 0 ? 'l' : 'r'}`, porchPoleGeo, matTimber);
        pole.position.set(px, L.plinthH - 0.02 * S, pz);
        animGroup.add(pole);

        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, L.wallBaseY + 1.44 * S, pz], [px, L.wallBaseY + 1.88 * S, entryZ + 0.06 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S });

        const drapePts = [
            [sgn * 0.48 * S, L.wallBaseY + 1.76 * S, entryZ + 0.16 * S],
            [sgn * 0.64 * S, L.wallBaseY + 1.12 * S, entryZ + 0.22 * S],
            [sgn * 0.72 * S, L.wallBaseY + 0.56 * S, entryZ + 0.19 * S],
            [sgn * 0.66 * S, L.wallBaseY + 0.04 * S, entryZ + 0.15 * S]
        ];
        const drape = makeMesh(`entry_drape_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(drapePts, [0.14 * S, 0.10 * S, 0.13 * S, 0.16 * S], 10, 8, { profile: 'd_trim' }), matCream);
        animGroup.add(drape);

        const tieRing = makeMesh(`drape_tie_ring_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.16 * S, 0.025 * S, 1, 2.4), matBrass);
        tieRing.position.set(sgn * 0.65 * S, L.wallBaseY + 0.96 * S, entryZ + 0.22 * S);
        animGroup.add(tieRing);
    }
    porchPoleGeo.dispose();

    // Heraldic Shield Plaque & 512px Motif Decal above Porch
    const plaque = markNamedPart(makeMesh(
        'pavilion_heraldic_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.66 * S, 0.09 * S, 0.025 * S, 2, 2.4)),
        matBrass
    ));
    plaque.position.set(0, L.wallBaseY + 2.18 * S, entryZ + 0.14 * S);
    animGroup.add(plaque);
    mountSurfaceDecal('pavilion_heraldic_decal', plaque, crestDecalMat, [0.50 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Perimeter Guy-Ropes & Anchored Timber Stakes (Clamped inside Plinth)
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.16 * S;
    const stakeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.34 * S], [0.072 * S, 0.38 * S], [0, 0.44 * S]], 8);
    const ropeAnchors = [
        [L.tentW * 0.48, L.tentD * 0.46, maxStakeX * 0.94, maxStakeZ * 0.88],
        [-L.tentW * 0.48, L.tentD * 0.46, -maxStakeX * 0.94, maxStakeZ * 0.88],
        [L.tentW * 0.48, -L.tentD * 0.46, maxStakeX * 0.94, -maxStakeZ * 0.90],
        [-L.tentW * 0.48, -L.tentD * 0.46, -maxStakeX * 0.94, -maxStakeZ * 0.90],
        [L.tentW * 0.50, 0, maxStakeX * 0.96, 0],
        [-L.tentW * 0.50, 0, -maxStakeX * 0.96, 0]
    ];
    for (let i = 0; i < ropeAnchors.length; i++) {
        const [ex, ez, sx, sz] = ropeAnchors[i];
        const stake = makeMesh(`tent_stake_${i}`, stakeGeo, matTimber);
        stake.position.set(sx, L.plinthH - 0.03 * S, sz);
        stake.rotation.z = sx > 0 ? -0.24 : 0.24;
        stake.rotation.x = sz > 0 ? 0.16 : (sz < 0 ? -0.16 : 0);
        animGroup.add(stake);
        makeStrutBetween(
            `tent_guy_rope_${i}`,
            [ex, L.roofBaseY + 0.02 * S, ez],
            [sx, L.plinthH + 0.24 * S, sz],
            0.016 * S,
            matRope,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    stakeGeo.dispose();

    // 6. Side Flank Details & Back-3/4 Supply Alcove (4-View Polish)
    const shieldPts = [[0, -0.34 * S], [0.24 * S, -0.10 * S], [0.26 * S, 0.26 * S], [0, 0.32 * S], [-0.26 * S, 0.26 * S], [-0.24 * S, -0.10 * S]];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.06 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const bossGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.06 * S, 0.04 * S], [0, 0.06 * S]], 10);
    for (const sgn of [-1, 1]) {
        const flankX = sgn * (L.tentW * 0.5 * 0.965 + 0.04 * S);
        const flankWin = makeMesh(`flank_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.18 * S, 0.62 * S, 0.56 * S, 0.07 * S, 0.09 * S, 0.015 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTimber);
        flankWin.position.set(flankX, L.wallBaseY + 1.35 * S, 0);
        const flankGlow = makeMesh(`flank_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.44 * S, 0.38 * S, 0.01 * S, 1, 2.5), matGlow, false);
        flankGlow.position.set(flankX - sgn * 0.01 * S, L.wallBaseY + 1.35 * S, 0);
        animGroup.add(flankWin, flankGlow);

        const shield = makeMesh(`flank_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matCanvas);
        shield.position.set(flankX + sgn * 0.02 * S, L.wallBaseY + 0.72 * S, 0.52 * S);
        shield.rotation.y = sgn * Math.PI * 0.5;
        const boss = makeMesh(`flank_shield_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        boss.position.set(flankX + sgn * 0.05 * S, L.wallBaseY + 0.72 * S, 0.52 * S);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(shield, boss);
    }
    shieldGeo.dispose();
    bossGeo.dispose();

    // Rear (-Z) Window Shutter & Strapped Supply Trunk
    const rearZ = -(L.tentD * 0.5 * 0.965 + 0.03 * S);
    const rearWin = makeMesh('pavilion_rear_vent', makeRecessedPanel(0.92 * S, 0.66 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matTimber);
    rearWin.position.set(0, L.wallBaseY + 1.36 * S, rearZ);
    const rearGlow = makeMesh('pavilion_rear_glow', makeRoundedBox(0.72 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearGlow.position.set(0, L.wallBaseY + 1.36 * S, rearZ + 0.02 * S);
    animGroup.add(rearWin, rearGlow);

    const trunkZ = Math.max(-(L.plinthD * 0.5 - 0.38 * S), -(L.tentD * 0.5 + 0.34 * S));
    const rearTrunk = markNamedPart(makeMesh('rear_supply_trunk', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.52 * S, 0.54 * S, 0.04 * S, 2, 2.4)), matTimber));
    rearTrunk.position.set(-0.36 * S, L.plinthH + 0.24 * S, trunkZ);
    rearTrunk.rotation.y = (rand() - 0.5) * 0.06;
    const trunkBand = makeMesh('rear_trunk_clasp', makeRoundedBox(0.16 * S, 0.18 * S, 0.58 * S, 0.02 * S, 1, 2.5), matBrass);
    trunkBand.position.set(-0.36 * S, L.plinthH + 0.34 * S, trunkZ);
    animGroup.add(rearTrunk, trunkBand);

    // 7. Hero Asymmetric War-Camp Gear (Structure Knob: hasCommandCampGear)
    if (hasCommandCampGear) {
        // Left-Front (+X, +Z): Standing Siege War Standard with Skinned Banner
        const stdX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.porchWidth * 0.5 + 0.68 * S);
        const stdZ = Math.min(L.plinthD * 0.5 - 0.34 * S, entryZ + 0.52 * S);
        const stdBase = makeMesh('war_standard_socket', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]], 10), matIron);
        stdBase.position.set(stdX, L.plinthH - 0.01 * S, stdZ);
        const stdPole = markNamedPart(makeMesh('war_standard_mast', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, 2.75 * S], [0.075 * S, 2.86 * S], [0, 3.12 * S]], 10), matTimber));
        stdPole.position.set(stdX, L.plinthH, stdZ);
        animGroup.add(stdBase, stdPole);

        makeStrutBetween('war_standard_crossbar', [stdX - 0.42 * S, L.plinthH + 2.52 * S, stdZ], [stdX + 0.42 * S, L.plinthH + 2.52 * S, stdZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.68 * S, 1.32 * S, 0.02 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.07 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        bannerGeo.translate(stdX, L.plinthH + 2.50 * S, stdZ + 0.04 * S);
        const warBanner = bindAutoSkinByAxis('war_standard_banner', bannerGeo, matCanvas, {
            boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: animGroup, ignoreGroundAlign: true
        });
        warBanner.mesh.receiveShadow = false;

        // Right-Front (-X, +Z): Forged Iron Siege Brazier with Glowing Embers
        const brzX = -Math.min(L.plinthW * 0.5 - 0.40 * S, L.porchWidth * 0.5 + 0.64 * S);
        const brzZ = Math.min(L.plinthD * 0.5 - 0.40 * S, entryZ + 0.48 * S);
        const bowlPts = [[0, 0], [0.16 * S, 0.02 * S], [0.32 * S, 0.16 * S], [0.35 * S, 0.30 * S], [0.28 * S, 0.30 * S], [0.22 * S, 0.14 * S], [0, 0.10 * S]];
        const brazierBowl = markNamedPart(makeMesh('siege_brazier_bowl', makeLatheProfile(bowlPts, lodSeg(14, 10)), matIron));
        brazierBowl.position.set(brzX, L.plinthH + 0.58 * S, brzZ);
        animGroup.add(brazierBowl);

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `brazier_leg_${i}`,
                [brzX + Math.cos(a) * 0.16 * S, L.plinthH + 0.64 * S, brzZ + Math.sin(a) * 0.16 * S],
                [brzX + Math.cos(a) * 0.28 * S, L.plinthH - 0.01 * S, brzZ + Math.sin(a) * 0.28 * S],
                0.032 * S,
                matIron,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        const emberCluster = makeMesh('siege_brazier_embers', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05 }), matGlow, false);
        emberCluster.position.set(brzX, L.plinthH + 0.80 * S, brzZ);
        animGroup.add(emberCluster);

        // Right-Flank (-X): Banded Supply Barrel & Angled Siege Crate
        const brlX = -Math.min(L.plinthW * 0.5 - 0.36 * S, L.tentW * 0.5 + 0.34 * S);
        const brlZ = -0.32 * S;
        const barrelPts = [[0, 0], [0.22 * S, 0], [0.27 * S, 0.28 * S], [0.27 * S, 0.44 * S], [0.22 * S, 0.72 * S], [0, 0.72 * S]];
        const barrel = markNamedPart(makeMesh('camp_supply_barrel', makeLatheProfile(barrelPts, lodSeg(14, 10)), matTimber));
        barrel.position.set(brlX, L.plinthH - 0.01 * S, brlZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([[0, 0], [0.282 * S, 0], [0.282 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(14, 10));
        for (const hy of [0.16 * S, 0.52 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(brlX, L.plinthH + hy, brlZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const crate = makeMesh('camp_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.48 * S, 0.54 * S, 0.035 * S, 2, 2.4)), matTimber);
        crate.position.set(brlX, L.plinthH + 0.23 * S, brlZ + 0.64 * S);
        crate.rotation.y = 0.22 + (rand() - 0.5) * 0.06;
        animGroup.add(crate);
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, entryZ + L.porchDepth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.porchWidth * 0.44, L.wallBaseY + 1.15 * S, entryZ + L.porchDepth * 0.78 + 0.08 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_pavilion_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}