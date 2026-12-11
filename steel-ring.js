// Asset: steel_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Forged beveled steel band, matte leather shoulder wraps, faceted rune gem in core_pivot, optional runic crest & velvet stand.

export const meta = {
    id: 'steel_ring',
    name: 'Forged Steel Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_relic'],
    sceneTags: ['ring', 'steel', 'jewelry', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasRunicCrest: { type: 'boolean', group: 'structure', default: true },
        hasVelvetStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Runic Steel Signet', values: { rarity: 'epic', accentColor: '', bandWidth: 1.0, hasRunicCrest: true, hasVelvetStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Simple Iron Band', values: { rarity: 'common', accentColor: '', bandWidth: 0.80, hasRunicCrest: false, hasVelvetStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Paladin Signet', values: { rarity: 'legendary', accentColor: '', bandWidth: 1.25, hasRunicCrest: true, hasVelvetStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Rune Ring', values: { rarity: 'epic', accentColor: '#00E5FF', bandWidth: 1.05, hasRunicCrest: true, hasVelvetStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Forged Signet', values: { rarity: 'rare', accentColor: '#FF9E2C', bandWidth: 1.15, hasRunicCrest: true, hasVelvetStand: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'forged_iron_amulet', 'stylized_treasure_chest', 'runic_bronze_key'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.8, 1.3, 1.0);
    const hasRunicCrest = options.hasRunicCrest !== undefined ? Boolean(options.hasRunicCrest) : true;
    const hasVelvetStand = options.hasVelvetStand !== undefined ? Boolean(options.hasVelvetStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandWidth, hasRunicCrest, hasVelvetStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { steel: '#9BA5B2', iron: '#3A414A', trim: '#8E99A8', gem: '#8FD3F4', velvet: '#4A3628' },
        rare: { steel: '#B8C4D0', iron: '#3A414A', trim: '#C4CBD6', gem: '#2F81F7', velvet: '#293D5E' },
        epic: { steel: '#C2CDD9', iron: '#363C47', trim: '#D4A24C', gem: '#A371F7', velvet: '#4A2B4F' },
        legendary: { steel: '#CED8E3', iron: '#323842', trim: '#E6B84C', gem: '#FF3B6B', velvet: '#6B2432' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const standH = hasVelvetStand ? 0.068 * S : 0;
    const rOuter = 0.165 * S;
    const rInner = 0.118 * S;
    const bandW = 0.092 * S * bandWidth;
    const halfW = bandW * 0.5;
    const ringCenterY = standH + rOuter + 0.008 * S;
    const crownY = ringCenterY + rOuter + 0.012 * S;
    const gemY = crownY + 0.036 * S;

    const L = strictLayout({
        S,
        bandWidth,
        standH,
        rOuter,
        rInner,
        rMid: (rOuter + rInner) * 0.5,
        bandW,
        halfW,
        ringCenterY,
        crownY,
        gemY,
        rBezel: 0.056 * S,
        rGem: 0.038 * S,
        rMedallion: 0.034 * S,
        standW: 0.27 * S,
        standD: 0.21 * S
    });

    const matSteel = makeMat('mat_ring_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_ring_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_ring_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_ring_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matGem = makeMat('mat_ring_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ring_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8F4FF';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.moveTo(cx - rad * 0.36, cy - rad * 0.16);
        ctx.lineTo(cx, cy - rad * 0.48);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.16);
        ctx.moveTo(cx - rad * 0.30, cy + rad * 0.20);
        ctx.lineTo(cx + rad * 0.30, cy - rad * 0.12);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        transparent: true,
        roughness: 0.32,
        metalness: 0.40,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_steel) matByName.mat_ring_steel.color.set(p.steel);
        if (matByName.mat_ring_iron) matByName.mat_ring_iron.color.set(p.iron);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_velvet) matByName.mat_ring_velvet.color.set(p.velvet);
        if (matByName.mat_ring_gem) {
            matByName.mat_ring_gem.color.set(g);
            setDayEmissive(matByName.mat_ring_gem, g, 0.35);
            setNightEmissive(matByName.mat_ring_gem, g, 1.45);
        }
        if (matByName.mat_ring_rune_decal) {
            setDayEmissive(matByName.mat_ring_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_ring_rune_decal, g, 0.85);
        }
    });

    const bev = 0.011 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, -L.halfW * 0.78],
        [L.rInner + bev, -L.halfW],
        [L.rOuter - bev, -L.halfW],
        [L.rOuter, -L.halfW * 0.74],
        [L.rOuter, L.halfW * 0.74],
        [L.rOuter - bev, L.halfW],
        [L.rInner + bev, L.halfW],
        [L.rInner, L.halfW * 0.78],
        [L.rInner, -L.halfW * 0.78]
    ], 28));
    const bandMesh = markNamedPart(makeMesh('ring_main_band', bandGeo, matSteel));
    bandMesh.position.set(0, L.ringCenterY, 0);
    bandMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const linerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.005 * S, -L.halfW * 0.58],
        [L.rInner + 0.006 * S, -L.halfW * 0.64],
        [L.rInner + 0.006 * S, L.halfW * 0.64],
        [L.rInner - 0.005 * S, L.halfW * 0.58],
        [L.rInner - 0.005 * S, -L.halfW * 0.58]
    ], 24));
    const linerMesh = markNamedPart(makeMesh('ring_inner_liner', linerGeo, matBrass));
    linerMesh.position.set(0, L.ringCenterY, 0);
    linerMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const channelGeo = makeLatheProfile([
        [L.rOuter - 0.004 * S, -L.halfW * 0.44],
        [L.rOuter + 0.005 * S, -L.halfW * 0.40],
        [L.rOuter + 0.005 * S, L.halfW * 0.40],
        [L.rOuter - 0.004 * S, L.halfW * 0.44],
        [L.rOuter - 0.004 * S, -L.halfW * 0.44]
    ], 28);
    const channelMesh = markNamedPart(makeMesh('ring_outer_channel', channelGeo, matIron));
    channelMesh.position.set(0, L.ringCenterY, 0);
    channelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(channelMesh);
    channelGeo.dispose();

    for (const [sideTag, zSgn] of [['front', 1], ['back', -1]]) {
        const y0 = zSgn > 0 ? L.halfW * 0.52 : -L.halfW * 0.88;
        const y1 = zSgn > 0 ? L.halfW * 0.88 : -L.halfW * 0.52;
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOuter - 0.008 * S, y0],
            [L.rOuter + 0.009 * S, y0 + 0.005 * S],
            [L.rOuter + 0.009 * S, y1 - 0.005 * S],
            [L.rOuter - 0.008 * S, y1],
            [L.rOuter - 0.008 * S, y0]
        ], 24));
        const rimMesh = makeMesh(`ring_rim_${sideTag}`, rimGeo, matSteel);
        rimMesh.position.set(0, L.ringCenterY, 0);
        rimMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(rimMesh);
        rimGeo.dispose();
    }

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.036 * S, L.bandW * 1.10, 0.009 * S, 2, 2.35));
    const footMesh = markNamedPart(makeMesh('ring_base_foot', footGeo, matIron));
    footMesh.position.set(0, L.ringCenterY - L.rOuter + 0.004 * S, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, L.bandW * 1.14, 0.011 * S, 2, 2.35));
    const wrapGeo = makeRoundedBox(0.032 * S, 0.052 * S, L.bandW * 1.24, 0.008 * S, 2, 2.3);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const ang = Math.PI * 0.5 - sgn * 0.62;
        const sx = Math.cos(ang) * (L.rOuter - 0.006 * S);
        const sy = L.ringCenterY + Math.sin(ang) * (L.rOuter - 0.006 * S);
        const sh = markNamedPart(makeMesh(`ring_shoulder_${tag}`, shoulderGeo, matSteel));
        sh.position.set(sx, sy, 0);
        sh.rotation.z = -sgn * 0.62;
        animGroup.add(sh);

        const wrapAng = Math.PI * 0.5 - sgn * 0.92;
        const wx = Math.cos(wrapAng) * (L.rMid + 0.004 * S);
        const wy = L.ringCenterY + Math.sin(wrapAng) * (L.rMid + 0.004 * S);
        const wr = makeMesh(`ring_shoulder_wrap_${tag}`, wrapGeo, matLeather);
        wr.position.set(wx, wy, 0);
        wr.rotation.z = -sgn * 0.92;
        animGroup.add(wr);
    }
    shoulderGeo.dispose();
    wrapGeo.dispose();

    const bezelBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBezel * 1.12, 0],
        [L.rBezel * 1.20, 0.018 * S],
        [L.rBezel * 0.96, 0.036 * S],
        [0, 0.036 * S]
    ], 8)));
    const bezelBase = markNamedPart(makeMesh('ring_bezel_base', bezelBaseGeo, matIron));
    bezelBase.position.set(0, L.crownY - 0.018 * S, 0);
    animGroup.add(bezelBase);
    bezelBaseGeo.dispose();

    const bezelCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rBezel * 0.72, 0],
        [L.rBezel * 1.04, 0.004 * S],
        [L.rBezel * 0.98, 0.028 * S],
        [L.rBezel * 0.72, 0.028 * S],
        [L.rBezel * 0.72, 0]
    ], 8)));
    const bezelCollar = markNamedPart(makeMesh('ring_bezel_collar', bezelCollarGeo, matBrass));
    bezelCollar.position.set(0, L.crownY + 0.010 * S, 0);
    animGroup.add(bezelCollar);
    bezelCollarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });

    const gemGeo = makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rGem * 0.96, 0.004 * S],
        [L.rGem * 0.62, 0.026 * S],
        [0, 0.032 * S]
    ], 8));
    const gemMesh = markNamedPart(makeMesh('ring_core_gem', gemGeo, matGem, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const r0 = L.rBezel * 0.96;
        const r1 = L.rBezel * 1.02;
        const r2 = L.rGem * 0.82;
        const prongGeo = makeTaperedTube([
            [c * r0, L.crownY + 0.006 * S, s * r0],
            [c * r1, L.crownY + 0.036 * S, s * r1],
            [c * r2, L.gemY + 0.024 * S, s * r2]
        ], [0.010 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`ring_prong_${i + 1}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const rivetAngles = [-0.42, 0.42, Math.PI - 0.42, Math.PI + 0.42, -0.88, Math.PI + 0.88];
    for (let i = 0; i < rivetAngles.length; i++) {
        const ang = rivetAngles[i];
        const rStud = L.rOuter + 0.006 * S;
        const stud = makeMesh(`ring_rivet_${i + 1}`, rivetGeo, matBrass);
        stud.position.set(Math.cos(ang) * rStud, L.ringCenterY + Math.sin(ang) * rStud, 0);
        animGroup.add(stud);
    }
    rivetGeo.dispose();

    if (hasRunicCrest) {
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const archPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const ang = Math.PI * 0.5 - sgn * (0.28 + t * 0.72);
                const rArc = L.rOuter + 0.016 * S + Math.sin(t * Math.PI) * 0.014 * S;
                archPts.push([Math.cos(ang) * rArc, L.ringCenterY + Math.sin(ang) * rArc, 0]);
            }
            const archGeo = makeTaperedTube(archPts, [0.007 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`ring_crest_arch_${tag}`, archGeo, matBrass));
            archGeo.dispose();
        }

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [L.rMedallion, -0.008 * S],
            [L.rMedallion * 1.06, 0.004 * S],
            [L.rMedallion * 0.92, 0.012 * S],
            [0, 0.012 * S]
        ], 16));
        const frontMed = markNamedPart(makeMesh('ring_front_medallion', medGeo, matBrass));
        frontMed.position.set(0, L.crownY - 0.002 * S, L.rBezel * 0.96);
        frontMed.rotation.x = Math.PI * 0.5;
        animGroup.add(frontMed);

        const backMed = makeMesh('ring_back_medallion', medGeo, matIron);
        backMed.position.set(0, L.crownY - 0.002 * S, -L.rBezel * 0.96);
        backMed.rotation.x = -Math.PI * 0.5;
        animGroup.add(backMed);
        medGeo.dispose();

        mountSurfaceDecal('ring_crest_decal', frontMed, matRuneDecal, [L.rMedallion * 1.60, L.rMedallion * 1.60], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    if (hasVelvetStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, 0.038 * S, L.standD, 0.010 * S, 2, 2.35, 0.94));
        const plinthMesh = markNamedPart(makeMesh('ring_stand_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, 0.019 * S, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.94, 0.016 * S, L.standD * 0.94, 0.006 * S, 2, 2.3));
        const rimBand = makeMesh('ring_stand_trim', rimBandGeo, matBrass);
        rimBand.position.set(0, 0.042 * S, 0);
        animGroup.add(rimBand);
        rimBandGeo.dispose();

        const cushionGeo = makeRoundedBox(L.standW * 0.82, 0.036 * S, L.standD * 0.80, 0.014 * S, 2, 2.45);
        const cushionMesh = markNamedPart(makeMesh('ring_stand_cushion', cushionGeo, matLeather));
        cushionMesh.position.set(0, 0.056 * S, 0);
        animGroup.add(cushionMesh);
        cushionGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const clasp = makeMesh(`ring_stand_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(0, 0.022 * S, zSgn * (L.standD * 0.5 - 0.002 * S));
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_steel_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}