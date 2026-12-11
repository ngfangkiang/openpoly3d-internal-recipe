// Asset: potted_indoor_fern | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi
// Primary: Glazed ceramic planter + sculpted pinnate fern crown | Secondary: Mid-century wood stand + brass accents

export const meta = {
    id: 'potted_indoor_fern',
    name: 'Potted Indoor Fern',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interior_decor', 'botanical_prop', 'night_accent'],
    sceneTags: ['plant', 'fern', 'potted_plant', 'interior', 'decor', 'ceramic', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_walnut', options: ['terracotta_walnut', 'sage_ceramic', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        frondCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasWoodStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Mid-Century Fern', values: { colorway: 'terracotta_walnut', accentColor: '', potHeight: 0.36, frondCount: 12, hasWoodStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tabletop Fern', values: { colorway: 'sage_ceramic', accentColor: '', potHeight: 0.26, frondCount: 8, hasWoodStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Floor Fern', values: { colorway: 'obsidian_brass', accentColor: '', potHeight: 0.46, frondCount: 16, hasWoodStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cozy Fairy-Lit Fern', values: { colorway: 'terracotta_walnut', accentColor: '#FF9E2C', potHeight: 0.38, frondCount: 14, hasWoodStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Minimal Sage Planter', values: { colorway: 'sage_ceramic', accentColor: '#7CE8A8', potHeight: 0.42, frondCount: 10, hasWoodStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['midcentury_lounge_chair', 'walnut_credenza_cabinet', 'brass_arc_floor_lamp', 'ceramic_side_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_walnut', 'sage_ceramic', 'obsidian_brass'], 'terracotta_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potHeight = clamp(options.potHeight, 0.26, 0.48, 0.36);
    const frondCount = clampInt(options.frondCount, 8, 16, 12);
    const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, potHeight, frondCount, hasWoodStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_walnut: {
            pot: '#C86D4A', potBand: '#F0DFC8', saucer: '#A65438',
            wood: '#7A4F2B', brass: '#D4A24C', soil: '#463326', pebble: '#9E9689',
            frondOuter: '#2E7D44', frondInner: '#56A846', stem: '#275933', glow: '#FF9E2C'
        },
        sage_ceramic: {
            pot: '#7FA38D', potBand: '#F4EFE4', saucer: '#607F6D',
            wood: '#C8A57B', brass: '#D8B262', soil: '#443225', pebble: '#B7B0A4',
            frondOuter: '#2B6E3E', frondInner: '#63B652', stem: '#23512F', glow: '#FFE394'
        },
        obsidian_brass: {
            pot: '#343A44', potBand: '#D4A24C', saucer: '#272C34',
            wood: '#5A3A22', brass: '#DFB05A', soil: '#3A2B20', pebble: '#7A808A',
            frondOuter: '#25693B', frondInner: '#4DA34E', stem: '#1E4C2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const potH = potHeight * S;
    const standLiftY = hasWoodStand ? 0.14 * S : 0;
    const saucerH = 0.032 * S;
    const saucerFloorThick = 0.014 * S;
    const potBaseY = standLiftY + saucerFloorThick;
    const potTopY = potBaseY + potH;
    const soilY = potBaseY + potH * 0.84;

    const L = strictLayout({
        S, potH, standLiftY, saucerH, saucerFloorThick, potBaseY, potTopY, soilY,
        rPotBot: 0.135 * S, rPotBelly: 0.188 * S, rPotTop: 0.174 * S, rPotLip: 0.184 * S,
        rPotInner: 0.156 * S, rSaucerBot: 0.148 * S, rSaucerTop: 0.172 * S,
        rStandRing: 0.214 * S, rLegBot: 0.015 * S, rLegTop: 0.021 * S,
        standLegH: standLiftY + potH * 0.62, crossH: 0.028 * S, crossW: 0.032 * S,
        frondCount, hasWoodStand
    });

    const matPot = makeMat('mat_fern_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.35
    });
    const matPotBand = makeMat('mat_fern_pot_band', 'secondary_trim', {
        color: pal.potBand, roughness: 0.48, metalness: 0.04
    });
    const matSaucer = makeMat('mat_fern_saucer', 'stone_mineral', {
        color: pal.saucer, roughness: 0.78, metalness: 0.02
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_fern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSoil = makeMat('mat_fern_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.0, aoBottom: 0.46
    });
    const matPebble = makeMat('mat_fern_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.84, metalness: 0.02
    });
    const matFrondOuter = makeMat('mat_fern_frond_outer', 'organic_skin', {
        color: pal.frondOuter, roughness: 0.58, metalness: 0.02, aoBottom: 0.64, aoTop: 1.06
    });
    const matFrondInner = makeMat('mat_fern_frond_inner', 'organic_skin', {
        color: pal.frondInner, roughness: 0.52, metalness: 0.02, aoBottom: 0.68, aoTop: 1.08
    });
    const matStem = makeMat('mat_fern_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_fern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fern_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#63B652';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.36, w * 0.18, h * 0.12, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F5E8CE';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NEPHROLEPIS', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fern_pot) matByName.mat_fern_pot.color.set(p.pot);
        if (matByName.mat_fern_pot_band) matByName.mat_fern_pot_band.color.set(p.potBand);
        if (matByName.mat_fern_saucer) matByName.mat_fern_saucer.color.set(p.saucer);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_fern_brass) matByName.mat_fern_brass.color.set(p.brass);
        if (matByName.mat_fern_frond_outer) matByName.mat_fern_frond_outer.color.set(p.frondOuter);
        if (matByName.mat_fern_frond_inner) matByName.mat_fern_frond_inner.color.set(p.frondInner);
        if (matByName.mat_fern_stem) matByName.mat_fern_stem.color.set(p.stem);
        if (matByName.mat_fern_glow) {
            matByName.mat_fern_glow.color.set(g);
            setDayEmissive(matByName.mat_fern_glow, g, 0.18);
            setNightEmissive(matByName.mat_fern_glow, g, 1.55);
        }
    });

    const potGroup = makeGroup('planter_base_group');
    animGroup.add(potGroup);

    const saucerGeo = makeLatheProfile([
        [0, 0], [L.rSaucerBot, 0], [L.rSaucerTop, L.saucerH],
        [L.rSaucerTop - 0.012 * S, L.saucerH], [L.rSaucerBot - 0.008 * S, L.saucerFloorThick], [0, L.saucerFloorThick]
    ], 18);
    const saucerMesh = markNamedPart(makeMesh('ceramic_drip_saucer', saucerGeo, matSaucer));
    saucerMesh.position.set(0, L.standLiftY, 0);
    potGroup.add(saucerMesh);
    saucerGeo.dispose();

    const potGeo = makeLatheProfile([
        [0, 0], [L.rPotBot, 0], [L.rPotBot + 0.012 * S, L.potH * 0.08],
        [L.rPotBelly, L.potH * 0.44], [L.rPotTop, L.potH * 0.88],
        [L.rPotLip, L.potH * 0.94], [L.rPotLip, L.potH],
        [L.rPotInner, L.potH], [L.rPotInner - 0.006 * S, L.potH * 0.80], [0, L.potH * 0.80]
    ], 20);
    const potMesh = markNamedPart(makeMesh('ceramic_planter_pot', potGeo, matPot));
    potMesh.position.set(0, L.potBaseY, 0);
    potGroup.add(potMesh);
    potGeo.dispose();

    const bandY0 = L.potH * 0.66;
    const bandY1 = L.potH * 0.78;
    const rBand = L.rPotBelly - 0.004 * S;
    const bandGeo = makeLatheProfile([
        [0, bandY0], [rBand, bandY0], [rBand + 0.006 * S, bandY0 + 0.008 * S],
        [rBand + 0.006 * S, bandY1 - 0.008 * S], [rBand - 0.003 * S, bandY1], [0, bandY1]
    ], 20);
    const bandMesh = markNamedPart(makeMesh('ceramic_accent_band', bandGeo, matPotBand));
    bandMesh.position.set(0, L.potBaseY, 0);
    potGroup.add(bandMesh);
    bandGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh('brass_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matBrass));
    plaqueMesh.position.set(0, L.potBaseY + L.potH * 0.72, rBand + 0.008 * S);
    potGroup.add(plaqueMesh);
    mountSurfaceDecal('fern_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.072 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045 });

    if (L.hasWoodStand) {
        const standGroup = makeGroup('wood_plant_stand_group');
        potGroup.add(standGroup);

        const crossY = L.standLiftY - L.crossH * 0.5 + 0.004 * S;
        const crossSpan = L.rStandRing * 2.02;
        const crossA = markNamedPart(makeMesh('stand_crossbar_a', makeRoundedBox(crossSpan, L.crossH, L.crossW, 0.006 * S, 2, 2.5), matWood));
        crossA.position.set(0, crossY, 0);
        crossA.rotation.y = Math.PI * 0.25;
        const crossB = markNamedPart(makeMesh('stand_crossbar_b', makeRoundedBox(crossSpan, L.crossH - 0.008 * S, L.crossW - 0.004 * S, 0.005 * S, 2, 2.5), matWood));
        crossB.position.set(0, crossY, 0);
        crossB.rotation.y = -Math.PI * 0.25;
        const hubGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, L.crossH + 0.006 * S], [0, L.crossH + 0.006 * S]], 12);
        const hubCap = makeMesh('stand_center_brass_hub', hubGeo, matBrass);
        hubCap.position.set(0, crossY - (L.crossH + 0.006 * S) * 0.5, 0);
        standGroup.add(crossA, crossB, hubCap);
        hubGeo.dispose();

        const legGeo = makeLatheProfile([
            [0, 0], [L.rLegBot, 0], [L.rLegBot + 0.002 * S, 0.05 * S],
            [L.rLegTop, L.standLegH - 0.012 * S], [L.rLegTop * 0.72, L.standLegH], [0, L.standLegH]
        ], 10);
        const ferruleGeo = makeLatheProfile([
            [0, 0], [L.rLegBot + 0.0025 * S, 0], [L.rLegBot + 0.0042 * S, 0.052 * S], [0, 0.052 * S]
        ], 10);

        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const lx = Math.cos(ang) * L.rStandRing;
            const lz = Math.sin(ang) * L.rStandRing;
            const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            standGroup.add(leg, ferrule);

            const cleatY = L.potBaseY + L.potH * 0.44;
            makeStrutBetween(`stand_cradle_cleat_${i + 1}`, [lx, cleatY, lz], [Math.cos(ang) * (L.rPotBelly - 0.012 * S), cleatY, Math.sin(ang) * (L.rPotBelly - 0.012 * S)], 0.011 * S, matBrass, { parent: standGroup, embed: 0.012 * S });
        }
        legGeo.dispose();
        ferruleGeo.dispose();
    }

    const soilGeo = makeSmoothBlob(L.rPotInner * 0.96, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11 });
    const soilMesh = markNamedPart(makeMesh('potting_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilY, 0);
    potGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleCoords = [
        [0.072, 0.058, 0.022], [-0.084, 0.044, 0.019], [0.052, -0.076, 0.021],
        [-0.066, -0.064, 0.018], [0.012, 0.092, 0.017]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, pr] = pebbleCoords[i];
        const pebGeo = makeSmoothBlob(pr * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.92, seed: 30 + i * 7 });
        const peb = makeMesh(`river_pebble_${i + 1}`, pebGeo, matPebble);
        peb.position.set(px * S, L.soilY + 0.022 * S, pz * S);
        peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        potGroup.add(peb);
        pebGeo.dispose();
    }

    const stakeGroup = makeGroup('botanical_care_stake_group');
    stakeGroup.position.set(0.088 * S, L.soilY + 0.015 * S, 0.056 * S);
    stakeGroup.rotation.set(0.14, -0.45, -0.16);
    const stakePin = makeMesh('care_stake_pin', makeRoundedBox(0.010 * S, 0.11 * S, 0.008 * S, 0.003 * S, 1, 2.5), matWood);
    stakePin.position.set(0, 0.04 * S, 0);
    const stakeHead = markNamedPart(makeMesh('care_stake_tag', makeRoundedBox(0.056 * S, 0.032 * S, 0.010 * S, 0.005 * S, 2, 2.4), matPotBand));
    stakeHead.position.set(0, 0.10 * S, 0);
    stakeGroup.add(stakePin, stakeHead);
    potGroup.add(stakeGroup);

    const lightRingPts = [];
    const lightRingSegs = 18;
    const rLightRing = L.rPotInner * 0.78;
    for (let i = 0; i < lightRingSegs; i++) {
        const a = (i / lightRingSegs) * Math.PI * 2;
        lightRingPts.push([Math.cos(a) * rLightRing, L.soilY + 0.044 * S, Math.sin(a) * rLightRing]);
    }
    const wireGeo = makeTaperedTube(lightRingPts, 0.0035 * S, 18, 5, { closed: true });
    const wireMesh = makeMesh('fairy_light_brass_ring', wireGeo, matBrass);
    potGroup.add(wireMesh);
    wireGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.26;
        const bx = Math.cos(a) * rLightRing;
        const bz = Math.sin(a) * rLightRing;
        const bulb = makeMesh(`fairy_light_bulb_${i + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.soilY + 0.050 * S, bz);
        potGroup.add(bulb);
    }
    bulbGeo.dispose();

    const foliageGroup = makeGroup('fern_foliage_crown');
    animGroup.add(foliageGroup);

    const leafProfile = [
        [1.0, 0.06], [0.42, 0.24], [-0.42, 0.24],
        [-1.0, 0.06], [-0.42, -0.14], [0.42, -0.14]
    ];

    const outerCount = Math.ceil(L.frondCount * 0.62);
    const innerCount = L.frondCount - outerCount;

    for (let tier = 0; tier < 2; tier++) {
        const isOuter = tier === 0;
        const count = isOuter ? outerCount : innerCount;
        const frondMat = isOuter ? matFrondOuter : matFrondInner;

        for (let i = 0; i < count; i++) {
            const baseYaw = (i / count) * Math.PI * 2 + (isOuter ? 0.18 : 0.55) + (rand() - 0.5) * 0.18;
            const lenScale = (isOuter ? 0.42 + rand() * 0.08 : 0.27 + rand() * 0.06) * S;
            const archH = (isOuter ? 0.24 + rand() * 0.06 : 0.29 + rand() * 0.05) * S;
            const droopY = (isOuter ? -0.12 - rand() * 0.05 : 0.04 + rand() * 0.04) * S;
            const maxW = (isOuter ? 0.072 : 0.056) * S;
            const rootR = (isOuter ? 0.055 : 0.026) * S;

            const frondHolder = makeGroup(`fern_frond_${isOuter ? 'outer' : 'inner'}_${i + 1}`);
            frondHolder.position.set(Math.cos(baseYaw) * rootR, L.soilY + 0.008 * S, Math.sin(baseYaw) * rootR);
            frondHolder.rotation.set(0, Math.atan2(Math.cos(baseYaw), Math.sin(baseYaw)), (rand() - 0.5) * 0.12);
            foliageGroup.add(frondHolder);

            const stemPts = [
                [0, -0.025 * S, 0],
                [0, archH * 0.58, lenScale * 0.24],
                [0, archH * 0.96, lenScale * 0.56],
                [0, archH * 0.64 + droopY * 0.45, lenScale * 0.84],
                [0, archH * 0.16 + droopY, lenScale]
            ];
            const stemGeo = makeTaperedTube(stemPts, [0.0075 * S, 0.0055 * S, 0.0042 * S, 0.0030 * S, 0.0018 * S], 7, 5);
            const stemMesh = makeMesh(`frond_stem_${isOuter ? 'o' : 'i'}_${i + 1}`, stemGeo, matStem);
            frondHolder.add(stemMesh);
            stemGeo.dispose();

            const bladePts = [
                [0, archH * 0.42, lenScale * 0.15],
                [0, archH * 0.78, lenScale * 0.36],
                [0, archH * 0.98, lenScale * 0.56],
                [0, archH * 0.82 + droopY * 0.25, lenScale * 0.74],
                [0, archH * 0.48 + droopY * 0.65, lenScale * 0.90],
                [0, archH * 0.12 + droopY, lenScale * 1.04]
            ];
            const stations = [
                { t: 0.00, profile: leafProfile, scaleX: maxW * 0.18, scaleY: 0.011 * S },
                { t: 0.16, profile: leafProfile, scaleX: maxW * 0.84, scaleY: 0.015 * S },
                { t: 0.32, profile: leafProfile, scaleX: maxW * 0.70, scaleY: 0.014 * S },
                { t: 0.48, profile: leafProfile, scaleX: maxW * 1.02, scaleY: 0.015 * S },
                { t: 0.64, profile: leafProfile, scaleX: maxW * 0.76, scaleY: 0.013 * S },
                { t: 0.80, profile: leafProfile, scaleX: maxW * 0.54, scaleY: 0.011 * S },
                { t: 1.00, profile: leafProfile, scaleX: maxW * 0.08, scaleY: 0.006 * S }
            ];
            const bladeGeo = makeLoftSurface(bladePts, stations, {
                tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
            });
            const bladeMesh = markNamedPart(makeMesh(`fern_blade_${isOuter ? 'o' : 'i'}_${i + 1}`, bladeGeo, frondMat));
            frondHolder.add(bladeMesh);
            bladeGeo.dispose();
        }
    }

    for (let f = 0; f < 3; f++) {
        const ang = f * (Math.PI * 2 / 3) + 0.42;
        const rCurl = 0.022 * S;
        const hCurl = (0.14 + f * 0.025) * S;
        const curlPts = [
            [0, -0.020 * S, 0],
            [0, hCurl * 0.45, 0.008 * S],
            [0, hCurl * 0.88, 0.024 * S],
            [0, hCurl + rCurl * 0.75, 0.036 * S],
            [0, hCurl + rCurl * 0.25, 0.016 * S],
            [0, hCurl + rCurl * 0.52, 0.024 * S]
        ];
        const curlGeo = makeTaperedTube(curlPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 10, 6);
        const curlMesh = markNamedPart(makeMesh(`fern_fiddlehead_${f + 1}`, curlGeo, matFrondInner));
        curlMesh.position.set(Math.cos(ang) * 0.020 * S, L.soilY + 0.012 * S, Math.sin(ang) * 0.020 * S);
        curlMesh.rotation.y = ang;
        foliageGroup.add(curlMesh);
        curlGeo.dispose();
    }

    addSocket('interior_socket', animGroup, [0, L.soilY + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(potGroup, { name: 'col_planter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(foliageGroup, { name: 'col_fern_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}