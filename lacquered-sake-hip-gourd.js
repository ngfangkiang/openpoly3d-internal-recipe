// Asset: lacquered_sake_hip_gourd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Double-bulb urushi lacquered sake hip gourd (hyotan) with gilded brass hardware, kamon crest decal, and braided silk kumihimo cord.

export const meta = {
    id: 'lacquered_sake_hip_gourd',
    name: 'Lacquered Sake Hip Gourd',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'hip_flask'],
    sceneTags: ['sake', 'gourd', 'hyotan', 'lacquer', 'feudal_japan', 'flask', 'loot', 'pickup', 'consumable', 'vinyl_chibi'],
    region: ['east_asia', 'feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        lacquerStyle: { type: 'select', group: 'style', default: 'vermilion_gold', options: ['vermilion_gold', 'obsidian_gold', 'jade_celadon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellyRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCordAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Maki-e Gourd', values: { lacquerStyle: 'vermilion_gold', accentColor: '', bellyRatio: 1.0, hasCordAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Celadon Flask', values: { lacquerStyle: 'jade_celadon', accentColor: '', bellyRatio: 0.85, hasCordAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Shogun Obsidian Gourd', values: { lacquerStyle: 'obsidian_gold', accentColor: '', bellyRatio: 1.18, hasCordAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Spirit-Sealed Night Gourd', values: { lacquerStyle: 'obsidian_gold', accentColor: '#FF9E2C', bellyRatio: 1.05, hasCordAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Lacquer Vessel', values: { lacquerStyle: 'vermilion_gold', accentColor: '#C93B4B', bellyRatio: 0.92, hasCordAndTag: false, nightMode: false, scale: 1.08 } }
    },
    relatedAssets: ['feudal_sake_cup_tray', 'samurai_katana_scabbard', 'bamboo_tea_whisk_set', 'paper_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        makeSkinnedTube, inferPropVfxRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const lacquerStyle = pick(options.lacquerStyle, ['vermilion_gold', 'obsidian_gold', 'jade_celadon'], 'vermilion_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellyRatio = clamp(options.bellyRatio, 0.85, 1.18, 1.0);
    const hasCordAndTag = options.hasCordAndTag !== undefined ? Boolean(options.hasCordAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ lacquerStyle, accentColor, bellyRatio, hasCordAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: lacquerStyle === 'obsidian_gold' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        vermilion_gold: { primary: '#B82924', dip: '#4A1618', brass: '#D4A24C', cord: '#C93B4B', wood: '#B07D4B', cork: '#9C6B3F', glow: '#FF9E2C' },
        obsidian_gold: { primary: '#242228', dip: '#15141A', brass: '#E0B254', cord: '#B82924', wood: '#8A5C36', cork: '#8B5A32', glow: '#FF9E2C' },
        jade_celadon: { primary: '#3B7A63', dip: '#234C3E', brass: '#CFA052', cord: '#D8A24A', wood: '#B88956', cork: '#9E7044', glow: '#7FFFD4' }
    };
    const pal = PALETTES[lacquerStyle] || PALETTES.vermilion_gold;
    const cordHex = resolveHex(accentColor, pal.cord);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bellyRatio,
        bodyH: 0.375 * S,
        rFoot: 0.072 * S * bellyRatio,
        rLower: 0.130 * S * bellyRatio,
        rWaist: 0.058 * S * (0.90 + 0.10 * bellyRatio),
        rUpper: 0.092 * S * bellyRatio,
        rNeck: 0.034 * S,
        yLower: 0.375 * S * 0.29,
        yWaist: 0.375 * S * 0.61,
        yUpper: 0.375 * S * 0.80,
        stopperH: 0.068 * S,
        rMedallion: 0.044 * S * Math.min(1.12, bellyRatio)
    });

    const evalGourdR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u <= 0.29) {
            const t = u / 0.29;
            return L.rFoot + (L.rLower - L.rFoot) * Math.sin(t * Math.PI * 0.5);
        }
        if (u <= 0.61) {
            const t = (u - 0.29) / 0.32;
            const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
            return L.rLower + (L.rWaist - L.rLower) * s;
        }
        if (u <= 0.80) {
            const t = (u - 0.61) / 0.19;
            const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
            return L.rWaist + (L.rUpper - L.rWaist) * s;
        }
        const t = (u - 0.80) / 0.20;
        const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
        return L.rUpper + (L.rNeck - L.rUpper) * s;
    };

    const matLacquer = makeMat('mat_gourd_lacquer', 'primary_surface', {
        color: pal.primary, roughness: 0.18, metalness: 0.06,
        clearcoat: 0.62, clearcoatRoughness: 0.14, hdrClearcoat: 0.85,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matLacquerDip = makeMat('mat_gourd_dip', 'secondary_trim', {
        color: pal.dip, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.45, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_gourd_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCork = makeMat('mat_gourd_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.84, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matWood = makeMat('mat_gourd_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matCord = makeMat('mat_gourd_cord', 'cloth_accent', {
        color: cordHex, roughness: 0.76, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSeal = makeMat('mat_spirit_seal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_kamon_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#2A1212';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE5A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2CE72';
        for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.36;
            const py = cy + Math.sin(a) * rad * 0.36;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.21, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#2A1212';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.45,
        dayEmissive: '#332200', dayEmissiveIntensity: 0.05,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.45
    });

    const matTagDecal = makeCanvasDecal('mat_sake_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E3B1E';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.fillStyle = '#2A1810';
        ctx.font = `bold ${Math.round(w * 0.48)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('酒', w * 0.5, h * 0.44, w * 0.72);
        ctx.fillStyle = '#B82924';
        ctx.fillRect(w * 0.34, h * 0.72, w * 0.32, h * 0.16);
        ctx.fillStyle = '#FFF4D6';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('吟', w * 0.5, h * 0.80, w * 0.28);
    }, { width: 192, height: 256, roughness: 0.74, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.lacquerStyle] || PALETTES.vermilion_gold;
        const cHex = rHex(applied.accentColor, p.cord);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gourd_lacquer) matByName.mat_gourd_lacquer.color.set(p.primary);
        if (matByName.mat_gourd_dip) matByName.mat_gourd_dip.color.set(p.dip);
        if (matByName.mat_gourd_brass) matByName.mat_gourd_brass.color.set(p.brass);
        if (matByName.mat_gourd_cork) matByName.mat_gourd_cork.color.set(p.cork);
        if (matByName.mat_gourd_wood) matByName.mat_gourd_wood.color.set(p.wood);
        if (matByName.mat_gourd_cord) matByName.mat_gourd_cord.color.set(cHex);
        if (matByName.mat_spirit_seal) {
            matByName.mat_spirit_seal.color.set(gHex);
            setDayEmissive(matByName.mat_spirit_seal, gHex, 0.18);
            setNightEmissive(matByName.mat_spirit_seal, gHex, 1.35);
        }
    });

    // 1. Primary Double-Bulb Gourd Body
    const gourdPts = [[0, 0.008 * S]];
    const profileSteps = 26;
    for (let i = 0; i <= profileSteps; i++) {
        const y = (i / profileSteps) * L.bodyH;
        gourdPts.push([evalGourdR(y), y]);
    }
    gourdPts.push([0, L.bodyH]);
    const bodyGeo = makeLatheProfile(gourdPts, 24);
    const bodyMesh = markNamedPart(makeMesh('gourd_main_body', bodyGeo, matLacquer));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Stepped Foot Ring & Contrasting Lower Dip Band
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot * 1.06, 0], [L.rFoot * 1.09, 0.014 * S],
        [evalGourdR(0.022 * S) + 0.005 * S, 0.022 * S], [L.rFoot * 0.88, 0.022 * S], [0, 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('gourd_foot_ring', footGeo, matBrass)));
    footGeo.dispose();

    const dipPts = [];
    for (let i = 0; i <= 8; i++) {
        const y = 0.022 * S + (i / 8) * (L.bodyH * 0.16);
        dipPts.push([evalGourdR(y) + 0.004 * S, y]);
    }
    const dipGeo = makeLatheProfile([
        [evalGourdR(0.022 * S) - 0.002 * S, 0.022 * S],
        ...dipPts,
        [evalGourdR(0.022 * S + L.bodyH * 0.16) - 0.002 * S, 0.022 * S + L.bodyH * 0.16]
    ], 22);
    animGroup.add(makeMesh('gourd_lower_dip_band', dipGeo, matLacquerDip));
    dipGeo.dispose();

    // 3. Waist Brass Cinch Band & 4 Chunky Studs
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalGourdR(L.yWaist - 0.018 * S) - 0.002 * S, L.yWaist - 0.018 * S],
        [evalGourdR(L.yWaist - 0.016 * S) + 0.006 * S, L.yWaist - 0.016 * S],
        [L.rWaist + 0.008 * S, L.yWaist],
        [evalGourdR(L.yWaist + 0.016 * S) + 0.006 * S, L.yWaist + 0.016 * S],
        [evalGourdR(L.yWaist + 0.018 * S) - 0.002 * S, L.yWaist + 0.018 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('gourd_waist_band', waistBandGeo, matBrass)));
    waistBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`gourd_waist_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * (L.rWaist + 0.009 * S), L.yWaist, Math.sin(a) * (L.rWaist + 0.009 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Shoulder Fillet, Neck Ferrule & Rolled Pouring Lip
    const yShoulder = L.bodyH * 0.90;
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalGourdR(yShoulder - 0.008 * S) - 0.002 * S, yShoulder - 0.008 * S],
        [evalGourdR(yShoulder) + 0.006 * S, yShoulder],
        [evalGourdR(yShoulder + 0.012 * S) + 0.006 * S, yShoulder + 0.012 * S],
        [evalGourdR(yShoulder + 0.016 * S) - 0.002 * S, yShoulder + 0.016 * S]
    ], 18));
    animGroup.add(makeMesh('gourd_shoulder_fillet', shoulderGeo, matBrass));
    shoulderGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH - 0.022 * S],
        [L.rNeck * 1.18, L.bodyH - 0.018 * S],
        [L.rNeck * 1.15, L.bodyH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('gourd_neck_ferrule', neckGeo, matBrass)));
    neckGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.84, L.bodyH + 0.004 * S],
        [L.rNeck * 1.28, L.bodyH + 0.006 * S],
        [L.rNeck * 1.30, L.bodyH + 0.018 * S],
        [L.rNeck * 0.84, L.bodyH + 0.020 * S]
    ], 18));
    animGroup.add(makeMesh('gourd_mouth_lip', lipGeo, matLacquerDip));
    lipGeo.dispose();

    // 5. Cork Stopper, Lacquered Cap, Brass Bail & Core Spirit Gem
    const yCorkBot = L.bodyH - 0.010 * S;
    const yCorkTop = L.bodyH + L.stopperH * 0.62;
    const corkGeo = makeLatheProfile([
        [0, yCorkBot], [L.rNeck * 0.78, yCorkBot],
        [L.rNeck * 0.98, yCorkTop], [0, yCorkTop]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('gourd_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yCorkTop - 0.006 * S], [L.rNeck * 1.12, yCorkTop - 0.006 * S],
        [L.rNeck * 1.14, yCorkTop + 0.008 * S], [0, yCorkTop + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('gourd_stopper_collar', capCollarGeo, matBrass));
    capCollarGeo.dispose();

    const yCapTop = L.bodyH + L.stopperH;
    const capGeo = makeLatheProfile([
        [0, yCorkTop + 0.006 * S], [L.rNeck * 1.08, yCorkTop + 0.006 * S],
        [L.rNeck * 1.16, yCorkTop + 0.018 * S], [L.rNeck * 0.86, yCapTop - 0.005 * S],
        [0, yCapTop]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('gourd_stopper_cap', capGeo, matLacquerDip)));
    capGeo.dispose();

    const lugGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.3);
    const lugMesh = makeMesh('gourd_stopper_lug', lugGeo, matBrass);
    lugMesh.position.set(L.rNeck * 0.86, yCorkTop + 0.016 * S, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        bailPts.push([
            L.rNeck * 0.96 + Math.cos(a) * 0.016 * S,
            yCorkTop + 0.016 * S + Math.sin(a) * 0.016 * S,
            0
        ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0042 * S, 14, 6, { closed: true });
    animGroup.add(makeMesh('gourd_stopper_bail', bailGeo, matBrass));
    bailGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, yCapTop + 0.008 * S, 0], {
        role: 'energy_core', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('gourd_stopper_gem', gemGeo, matSeal));
    gemMesh.scale.set(1.0, 0.72, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. Front Kamon Medallion Bezel + Circular Maki-e Decal & Back Brass Boss
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rMedallion * 1.12, -0.010 * S],
        [L.rMedallion * 1.14, 0.005 * S], [L.rMedallion * 0.96, 0.007 * S],
        [0, 0.007 * S]
    ], 20));
    bezelGeo.rotateX(Math.PI * 0.5);
    const frontMedallion = markNamedPart(makeMesh('gourd_front_medallion', bezelGeo, matBrass));
    frontMedallion.position.set(0, L.yLower, L.rLower - 0.002 * S);
    animGroup.add(frontMedallion);
    bezelGeo.dispose();

    mountSurfaceDecal('gourd_kamon_decal', frontMedallion, matCrestDecal, [L.rMedallion * 1.78, L.rMedallion * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rMedallion * 0.78, -0.010 * S],
        [L.rMedallion * 0.80, 0.006 * S], [L.rMedallion * 0.45, 0.011 * S],
        [0, 0.012 * S]
    ], 16));
    backBossGeo.rotateX(-Math.PI * 0.5);
    const backBoss = makeMesh('gourd_back_boss', backBossGeo, matBrass);
    backBoss.position.set(0, L.yLower, -(L.rLower - 0.002 * S));
    animGroup.add(backBoss);
    backBossGeo.dispose();

    // 7. Optional Braided Silk Kumihimo Cord, Agemaki Knot, Netsuke Toggle, Skinned Tassel & Cedar Tag
    if (hasCordAndTag) {
        const wrapGeo = wrapRibbonOnSurface(
            (y) => evalGourdR(y) + 0.0075 * S,
            L.yWaist - 0.015 * S,
            L.yWaist + 0.015 * S,
            { turns: 2.25, samples: 40, thickness: 0.008 * S, width: 0.012 * S, embed: -0.002 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('cord_waist_wrap', wrapGeo, matCord)));
        wrapGeo.dispose();

        const knotAng = 0.28 * Math.PI;
        const rKnot = L.rWaist + 0.017 * S;
        const knotX = Math.sin(knotAng) * rKnot;
        const knotZ = Math.cos(knotAng) * rKnot;

        const knotCoreGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.4);
        const knotCore = markNamedPart(makeMesh('cord_front_knot', knotCoreGeo, matCord));
        knotCore.position.set(knotX, L.yWaist, knotZ);
        knotCore.rotation.y = knotAng;
        animGroup.add(knotCore);
        knotCoreGeo.dispose();

        for (const [sideIdx, sgn] of [-1, 1].entries()) {
            const loopPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = (k / 8) * Math.PI * 2;
                const lx = sgn * (0.018 * S + Math.sin(t) * 0.016 * S);
                const ly = Math.cos(t) * 0.014 * S;
                const lz = 0.006 * S + Math.sin(t * 0.5) * 0.006 * S;
                const rx = lx * Math.cos(knotAng) + lz * Math.sin(knotAng);
                const rz = -lx * Math.sin(knotAng) + lz * Math.cos(knotAng);
                loopPts.push([knotX + rx, L.yWaist + ly, knotZ + rz]);
            }
            const loopGeo = makeTaperedTube(loopPts, 0.0065 * S, 12, 6, { closed: true });
            animGroup.add(makeMesh(`cord_bow_loop_${sideIdx === 0 ? 'l' : 'r'}`, loopGeo, matCord));
            loopGeo.dispose();
        }

        // Stopper retainer tether strictly clearing upper bulb profile
        const tetherPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const y = L.yWaist + t * (yCorkTop + 0.016 * S - L.yWaist);
            const ang = knotAng + (Math.PI * 0.5 - knotAng) * t;
            const rClear = Math.max(evalGourdR(Math.min(y, L.bodyH)) + 0.014 * S, L.rNeck * 1.12);
            const r = k === 8 ? L.rNeck * 0.96 : rClear;
            tetherPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
        }
        const tetherGeo = makeTaperedTube(tetherPts, 0.0042 * S, 14, 6);
        animGroup.add(makeMesh('cord_stopper_tether', tetherGeo, matCord));
        tetherGeo.dispose();

        // Back-left hip belt toggle (Netsuke) for authentic hip-carry silhouette
        const netAng = -0.78 * Math.PI;
        const rNetBase = L.rWaist + 0.012 * S;
        const rNetOut = Math.max(L.rLower, L.rUpper) + 0.022 * S;
        const netY = L.yWaist - 0.055 * S;
        const netCordPts = [
            [Math.sin(netAng) * rNetBase, L.yWaist, Math.cos(netAng) * rNetBase],
            [Math.sin(netAng) * (rNetOut - 0.012 * S), L.yWaist - 0.024 * S, Math.cos(netAng) * (rNetOut - 0.012 * S)],
            [Math.sin(netAng) * rNetOut, netY, Math.cos(netAng) * rNetOut]
        ];
        const netCordGeo = makeTaperedTube(netCordPts, 0.0045 * S, 10, 6);
        animGroup.add(makeMesh('hip_netsuke_cord', netCordGeo, matCord));
        netCordGeo.dispose();

        const netGeo = makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 17 });
        const netMesh = markNamedPart(makeMesh('hip_netsuke_toggle', netGeo, matWood));
        netMesh.position.set(Math.sin(netAng) * rNetOut, netY - 0.010 * S, Math.cos(netAng) * rNetOut);
        netMesh.rotation.set(0.15, netAng, -0.10);
        animGroup.add(netMesh);
        netGeo.dispose();

        const netCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.012 * S, 0.009 * S], [0, 0.010 * S]
        ], 10));
        const netCap = makeMesh('hip_netsuke_cap', netCapGeo, matBrass);
        netCap.position.set(Math.sin(netAng) * rNetOut, netY + 0.006 * S, Math.cos(netAng) * rNetOut);
        animGroup.add(netCap);
        netCapGeo.dispose();

        // Skinned Silk Tassel hanging from the front-right waist knot, clearing lower bulb
        const rTasselClear = L.rLower + 0.020 * S;
        const tStartX = Math.sin(knotAng) * rKnot;
        const tStartZ = Math.cos(knotAng) * rKnot;
        const tOutX = Math.sin(knotAng) * rTasselClear;
        const tOutZ = Math.cos(knotAng) * rTasselClear;
        const tLen = Math.max(0.10 * S, L.yWaist - 0.065 * S);

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [tStartX, L.yWaist - 0.010 * S, tStartZ], {
            role: 'tassel_sway', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const dxT = tOutX - tStartX;
        const dzT = tOutZ - tStartZ;
        const tasselPts = [
            [0, 0, 0],
            [dxT * 0.75, -tLen * 0.24, dzT * 0.75],
            [dxT * 1.04, -tLen * 0.56, dzT * 1.04],
            [dxT * 1.08, -tLen * 0.82, dzT * 1.08],
            [dxT * 1.06, -tLen, dzT * 1.06]
        ];
        const tasselRadii = [0.005 * S, 0.006 * S, 0.013 * S, 0.017 * S, 0.011 * S];
        const tasselRig = makeSkinnedTube('gourd_silk_tassel', tasselPts, tasselRadii, matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
        });
        markNamedPart(tasselRig.mesh);

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.009 * S], [0.011 * S, -0.009 * S], [0.009 * S, 0.009 * S], [0, 0.009 * S]
        ], 12));
        const bellMesh = makeMesh('tassel_brass_bell', bellGeo, matBrass);
        bellMesh.position.set(dxT * 0.85, -tLen * 0.34, dzT * 0.85);
        tasselPivot.add(bellMesh);
        bellGeo.dispose();

        // Hanging Cedar Sake Tag on front-left (-X, +Z), staggered cleanly from knot & tassel
        const tagAng = -0.34 * Math.PI;
        const rTagClear = L.rLower + 0.018 * S;
        const tagX = Math.sin(tagAng) * rTagClear;
        const tagZ = Math.cos(tagAng) * rTagClear;
        const tagY = L.yLower + 0.025 * S;

        const tagStrPts = [
            [Math.sin(tagAng) * (L.rWaist + 0.010 * S), L.yWaist, Math.cos(tagAng) * (L.rWaist + 0.010 * S)],
            [Math.sin(tagAng) * (rTagClear - 0.006 * S), (L.yWaist + tagY) * 0.54, Math.cos(tagAng) * (rTagClear - 0.006 * S)],
            [tagX, tagY + 0.032 * S, tagZ]
        ];
        const tagStrGeo = makeTaperedTube(tagStrPts, 0.0036 * S, 10, 6);
        animGroup.add(makeMesh('sake_tag_string', tagStrGeo, matCord));
        tagStrGeo.dispose();

        const tagW = 0.044 * S, tagH = 0.064 * S, tagD = 0.009 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('sake_wood_tag', tagGeo, matWood));
        tagMesh.position.set(tagX, tagY, tagZ);
        tagMesh.rotation.set(-0.06 + (rand() - 0.5) * 0.04, tagAng, (rand() - 0.5) * 0.05);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('sake_tag_calligraphy', tagMesh, matTagDecal, [tagW * 0.82, tagH * 0.82], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gourd_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}