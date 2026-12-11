// Asset: abyssal_angler_lure | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Deep-sea bioluminescent angler esca lantern lure on a riveted nautical anchor plinth
// with S-curved illicium stalk, caged glass core, treble barbed hooks, and skinned tendril.

export const meta = {
    id: 'abyssal_angler_lure',
    name: 'Abyssal Angler Lure',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'bioluminescent_lure', 'fishing_relic'],
    sceneTags: ['abyssal', 'angler', 'lure', 'bioluminescent', 'deep_sea', 'loot', 'pickup', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasBarbedHooks: { type: 'boolean', group: 'structure', default: true },
        hasTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Trench Lure',
            values: { rarity: 'epic', accentColor: '', stalkHeight: 1.0, hasBarbedHooks: true, hasTendrils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Shallows Bait',
            values: { rarity: 'rare', accentColor: '', stalkHeight: 0.80, hasBarbedHooks: false, hasTendrils: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Leviathan Sovereign Lure',
            values: { rarity: 'legendary', accentColor: '', stalkHeight: 1.22, hasBarbedHooks: true, hasTendrils: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Biolume Pulse',
            values: { rarity: 'epic', accentColor: '#00E5FF', stalkHeight: 1.05, hasBarbedHooks: true, hasTendrils: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Trench Hook',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', stalkHeight: 0.92, hasBarbedHooks: true, hasTendrils: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_angler_lantern', 'deep_sea_diving_helm', 'bioluminescent_jelly_jar', 'kraken_brass_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 0.78, 1.25, 1.0);
    const hasBarbedHooks = options.hasBarbedHooks !== undefined ? Boolean(options.hasBarbedHooks) : true;
    const hasTendrils = options.hasTendrils !== undefined ? Boolean(options.hasTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, stalkHeight, hasBarbedHooks, hasTendrils, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#26E6D8', brass: '#9AA8B8', chitin: '#1E2C3E', fin: '#2A6A7C', iron: '#353F4B' },
        epic: { core: '#00E5FF', brass: '#D4A24C', chitin: '#1E2538', fin: '#325A7E', iron: '#343C47' },
        legendary: { core: '#FF9E2C', brass: '#E6B84C', chitin: '#271E34', fin: '#6A3864', iron: '#3B3442' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.072 * S;
    const stalkArchH = 0.375 * S * stalkHeight;
    const tipY = plinthH + stalkArchH;
    const tipZ = 0.068 * S;
    const bulbH = 0.132 * S;
    const crownDrop = 0.030 * S;
    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.135 * S,
        stalkBaseZ: -0.056 * S,
        stalkArchH,
        tipY,
        tipZ,
        corePivotY: tipY - 0.016 * S,
        crownDrop,
        bulbH,
        rBulb: 0.056 * S,
        bulbCenterDrop: crownDrop + bulbH * 0.48,
        finialEndDrop: crownDrop + bulbH + 0.026 * S,
        hasBarbedHooks: hasBarbedHooks ? 1 : 0,
        hasTendrils: hasTendrils ? 1 : 0
    });

    const matIron = makeMat('mat_lure_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.68, metalness: 0.28, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matChitin = makeMat('mat_lure_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.46, metalness: 0.06, microKind: 'scales', aoMode: 'warm'
    });
    const matFin = makeMat('mat_lure_fin', 'cloth_accent', {
        color: pal.fin, roughness: 0.52, metalness: 0.04, aoMode: 'cool'
    });
    const matBarnacle = makeMat('mat_lure_barnacle', 'stone_mineral', {
        color: '#9A9082', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlass = makeMat('mat_lure_glass', 'glass_clear', {
        color: '#D2F2FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_lure_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.04,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_lure_depth_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#182433';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
            ctx.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4000M', cx, cy + h * 0.24, w * 0.62);
    }, { size: 256, clipCircle: true, transparent: true, alphaTest: 0.35, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
        if (matByName.mat_lure_chitin) matByName.mat_lure_chitin.color.set(p.chitin);
        if (matByName.mat_lure_fin) matByName.mat_lure_fin.color.set(p.fin);
        if (matByName.mat_lure_iron) matByName.mat_lure_iron.color.set(p.iron);
        if (matByName.mat_lure_core) {
            matByName.mat_lure_core.color.set(g);
            setDayEmissive(matByName.mat_lure_core, g, 0.42);
            setNightEmissive(matByName.mat_lure_core, g, 1.55);
        }
    });

    // --- 1. Weighted Nautical Plinth Base (Grounded at y = 0) ---
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, 0.016 * S],
        [L.rPlinth * 0.90, 0.032 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.014 * S],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(18, 12)));
    const plinthMesh = markNamedPart(makeMesh('lure_anchor_plinth', plinthGeo, matIron));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brassBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.85, 0.022 * S],
        [L.rPlinth * 0.96, 0.024 * S],
        [L.rPlinth * 0.96, 0.044 * S],
        [L.rPlinth * 0.85, 0.046 * S]
    ], lodSeg(18, 12)));
    animGroup.add(makeMesh('lure_plinth_brass_ring', brassBandGeo, matBrass));
    brassBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`lure_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rPlinth * 0.94, 0.034 * S, Math.sin(ang) * L.rPlinth * 0.94);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Front brass depth-gauge housing + circular decal
    const gaugeRadius = 0.028 * S;
    const gaugeBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [gaugeRadius * 1.12, 0],
        [gaugeRadius * 1.12, 0.014 * S],
        [gaugeRadius * 0.96, 0.020 * S],
        [0, 0.020 * S]
    ], 16));
    gaugeBossGeo.rotateX(Math.PI * 0.5);
    const gaugeBoss = markNamedPart(makeMesh('lure_depth_gauge_boss', gaugeBossGeo, matBrass));
    gaugeBoss.position.set(0, 0.034 * S, L.rPlinth * 0.84);
    animGroup.add(gaugeBoss);
    gaugeBossGeo.dispose();

    mountSurfaceDecal('lure_depth_gauge_face', gaugeBoss, matPlaque, [gaugeRadius * 1.65, gaugeRadius * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Rear-mounted stalk socket collar
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.010 * S],
        [0.042 * S, L.plinthH - 0.010 * S],
        [0.045 * S, L.plinthH + 0.016 * S],
        [0.032 * S, L.plinthH + 0.034 * S],
        [0, L.plinthH + 0.034 * S]
    ], 14));
    const socketCollar = markNamedPart(makeMesh('lure_stalk_collar', collarGeo, matBrass));
    socketCollar.position.set(0, 0, L.stalkBaseZ);
    animGroup.add(socketCollar);
    collarGeo.dispose();

    // --- 2. S-Curved Illicium Stalk, Pressure Ferrules & Dorsal Fin Crest ---
    const stalkPts = [
        [0, L.plinthH - 0.008 * S, L.stalkBaseZ],
        [0, L.plinthH + L.stalkArchH * 0.24, L.stalkBaseZ - 0.032 * S],
        [0, L.plinthH + L.stalkArchH * 0.56, L.stalkBaseZ - 0.044 * S],
        [0, L.plinthH + L.stalkArchH * 0.88, L.stalkBaseZ - 0.010 * S],
        [0, L.plinthH + L.stalkArchH * 1.07, 0.012 * S],
        [0, L.plinthH + L.stalkArchH * 1.08, 0.052 * S],
        [0, L.tipY, L.tipZ]
    ];
    const stalkRadii = [0.025 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S];
    const stalkGeo = makeTaperedTube(stalkPts, stalkRadii, lodSeg(22, 14), lodSeg(10, 8), {
        profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('lure_illicium_stalk', stalkGeo, matChitin)));
    stalkGeo.dispose();

    const stalkCurve = new THREE.CatmullRomCurve3(stalkPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

    // Brass pressure ferrules gripping the curved stalk
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.016 * S, -0.010 * S], [0.024 * S, -0.008 * S],
        [0.024 * S, 0.008 * S], [0.016 * S, 0.010 * S]
    ], 12));
    for (const [idx, u, radScale] of [[1, 0.22, 1.05], [2, 0.50, 0.90], [3, 0.80, 0.72]]) {
        const pt = stalkCurve.getPoint(u);
        const tan = stalkCurve.getTangent(u).normalize();
        const fer = makeMesh(`lure_stalk_ferrule_${idx}`, ferruleGeo, matBrass);
        fer.position.copy(pt);
        fer.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
        fer.scale.set(radScale, 1.0, radScale);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // Sculpted dorsal spine nodules along the outer arch (strong back-3/4 silhouette)
    const noduleGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.75, scaleY: 1.4, scaleZ: 0.9, seed: 19 });
    for (const [idx, u, sc] of [[1, 0.34, 1.15], [2, 0.44, 1.0], [3, 0.62, 0.95], [4, 0.72, 0.85]]) {
        const pt = stalkCurve.getPoint(u);
        const tan = stalkCurve.getTangent(u).normalize();
        const outDir = new THREE.Vector3(0, tan.z, -tan.y).normalize();
        const nod = makeMesh(`lure_dorsal_nodule_${idx}`, noduleGeo, matChitin);
        nod.position.copy(pt).addScaledVector(outDir, 0.013 * S);
        nod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), outDir);
        nod.scale.setScalar(sc);
        animGroup.add(nod);
    }
    noduleGeo.dispose();

    // Sculpted dorsal fin-frill crest along upper stalk
    const finPts = [
        [0, 0], [0.052 * S, 0.014 * S], [0.072 * S, 0.056 * S],
        [0.044 * S, 0.076 * S], [0.008 * S, 0.054 * S], [-0.006 * S, 0.018 * S]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.009 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const dorsalFin = markNamedPart(makeMesh('lure_dorsal_fin_crest', finGeo, matFin));
    const finAnchor = stalkCurve.getPoint(0.66);
    dorsalFin.position.set(0, finAnchor.y - 0.012 * S, finAnchor.z - 0.006 * S);
    dorsalFin.rotation.set(0.32, Math.PI, 0);
    animGroup.add(dorsalFin);
    finGeo.dispose();

    // Tip brass eye-mount collar
    const tipMountGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.015 * S, -0.016 * S], [0.019 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]
    ], 12));
    const tipMount = makeMesh('lure_tip_mount', tipMountGeo, matBrass);
    tipMount.position.set(0, L.tipY, L.tipZ);
    animGroup.add(tipMount);
    tipMountGeo.dispose();

    // --- 3. Hanging Bioluminescent Esca Lantern Core (`core_pivot`) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, L.tipZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-360, 360], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
    });

    const swivelRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 8, 14);
    const swivelRing = makeMesh('lure_swivel_ring', swivelRingGeo, matBrass);
    swivelRing.position.set(0, -0.006 * S, 0);
    corePivot.add(swivelRing);
    swivelRingGeo.dispose();

    const evalBulbOuterR = (v) => {
        const t = Math.max(0, Math.min(1, v));
        return L.rBulb * (0.28 + 0.72 * Math.sin(Math.pow(t, 0.78) * Math.PI));
    };

    // Brass upper crown cap sealing the glass esca
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [0.018 * S, -0.014 * S],
        [0.032 * S, -L.crownDrop],
        [0.036 * S, -L.crownDrop - 0.014 * S],
        [0.022 * S, -L.crownDrop - 0.014 * S],
        [0, -L.crownDrop - 0.006 * S]
    ], 14));
    corePivot.add(markNamedPart(makeMesh('lure_esca_crown', crownCapGeo, matBrass)));
    crownCapGeo.dispose();

    // Outer tear-drop glass esca dome (FrontSide, depthWrite: false)
    const bulbProfile = [[0, -L.crownDrop - L.bulbH]];
    const bulbSteps = 10;
    for (let i = 0; i <= bulbSteps; i++) {
        const v = i / bulbSteps;
        const y = -L.crownDrop - L.bulbH + v * L.bulbH;
        bulbProfile.push([evalBulbOuterR(v), y]);
    }
    bulbProfile.push([0, -L.crownDrop]);
    const glassBulbGeo = makeLatheProfile(bulbProfile, lodSeg(18, 12));
    corePivot.add(markNamedPart(makeMesh('lure_esca_glass', glassBulbGeo, matGlass, false)));
    glassBulbGeo.dispose();

    // Inner opaque bioluminescent esca core (zero Z-sort flicker)
    const coreProfile = [[0, -L.crownDrop - L.bulbH * 0.84]];
    for (let i = 0; i <= 8; i++) {
        const v = 0.16 + (i / 8) * 0.68;
        const y = -L.crownDrop - L.bulbH + v * L.bulbH;
        coreProfile.push([evalBulbOuterR(v) * 0.64, y]);
    }
    coreProfile.push([0, -L.crownDrop - L.bulbH * 0.16]);
    const innerCoreGeo = makeLatheProfile(coreProfile, lodSeg(14, 10));
    corePivot.add(markNamedPart(makeMesh('lure_esca_core', innerCoreGeo, matCore, false)));
    innerCoreGeo.dispose();

    // Glowing floating biolume motes inside the glass shell
    const moteGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.022, -L.bulbCenterDrop + 0.018 * S, 0.014, 1.0],
        [2, -0.020, -L.bulbCenterDrop - 0.014 * S, 0.016, 0.85],
        [3, 0.004, -L.bulbCenterDrop + 0.006 * S, -0.024, 0.90]
    ]) {
        const mote = makeMesh(`lure_biolume_mote_${mi}`, moteGeo, matCore, false);
        mote.position.set(mx * S, my, mz * S);
        mote.scale.setScalar(ms);
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 4 Protective brass cage ribs strictly outside evalBulbOuterR(v) + 0.006 * S
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 7; k++) {
            const v = k / 7;
            const y = -L.crownDrop - L.bulbH + v * L.bulbH;
            const r = evalBulbOuterR(v) + 0.006 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.0048 * S, 10, 6, { profile: 'strap', capEnds: true });
        corePivot.add(makeMesh(`lure_cage_rib_${i + 1}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    // Bottom brass finial cap sealing the lower dome
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.finialEndDrop],
        [0.014 * S, -L.finialEndDrop + 0.012 * S],
        [0.028 * S, -L.crownDrop - L.bulbH + 0.006 * S],
        [0.024 * S, -L.crownDrop - L.bulbH + 0.016 * S],
        [0, -L.crownDrop - L.bulbH + 0.016 * S]
    ], 14));
    corePivot.add(markNamedPart(makeMesh('lure_esca_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    // --- 4. Optional Treble Barbed Abyssal Hooks (`hasBarbedHooks`) ---
    if (hasBarbedHooks) {
        const hookTopY = -L.finialEndDrop + 0.004 * S;
        const shankLen = 0.044 * S;
        const shankGeo = makeLatheProfile([
            [0, hookTopY - shankLen],
            [0.0055 * S, hookTopY - shankLen],
            [0.0055 * S, hookTopY],
            [0, hookTopY]
        ], 10);
        corePivot.add(markNamedPart(makeMesh('lure_hook_shank', shankGeo, matIron)));
        shankGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const hBaseY = hookTopY - shankLen + 0.006 * S;
            const hookPts = [
                [0, hBaseY + 0.008 * S, 0],
                [c * 0.014 * S, hBaseY - 0.012 * S, s * 0.014 * S],
                [c * 0.032 * S, hBaseY - 0.008 * S, s * 0.032 * S],
                [c * 0.040 * S, hBaseY + 0.014 * S, s * 0.040 * S],
                [c * 0.031 * S, hBaseY + 0.024 * S, s * 0.031 * S]
            ];
            const hookGeo = makeTaperedTube(hookPts, [0.0055 * S, 0.0052 * S, 0.0046 * S, 0.0034 * S, 0.0014 * S], 10, 6, {
                profile: 'round', capEnds: true
            });
            corePivot.add(markNamedPart(makeMesh(`lure_barbed_hook_${i + 1}`, hookGeo, matIron)));
            hookGeo.dispose();
        }
    }

    // --- 5. Optional Skinned Bioluminescent Tendril & Seabed Barnacles (`hasTendrils`) ---
    if (hasTendrils) {
        const tasselPivot = makeBonePivot('tassel_pivot', corePivot, [0, -L.crownDrop - L.bulbH * 0.72, -L.rBulb * 0.78], {
            role: 'soft_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-35, 35], z: [-35, 35] }
        });
        const tendrilPts = [
            [0, 0.004 * S, 0.006 * S],
            [0.006 * S, -0.028 * S, -0.024 * S],
            [-0.008 * S, -0.064 * S, -0.036 * S],
            [0.004 * S, -0.098 * S, -0.022 * S]
        ];
        makeSkinnedTube('lure_biolume_tendril', tendrilPts, [0.007 * S, 0.0055 * S, 0.004 * S, 0.0022 * S], matFin, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 6
        });

        // Two short glowing lateral angler barbels sprouting from crown collar
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const barbelPts = [
                [sgn * 0.022 * S, -L.crownDrop - 0.004 * S, 0],
                [sgn * 0.056 * S, -L.crownDrop - 0.018 * S, 0.014 * S],
                [sgn * 0.072 * S, -L.crownDrop - 0.048 * S, 0.004 * S]
            ];
            const bGeo = makeTaperedTube(barbelPts, [0.005 * S, 0.0038 * S, 0.002 * S], 8, 6, { capEnds: true });
            corePivot.add(makeMesh(`lure_lateral_barbel_${side}`, bGeo, matFin));
            bGeo.dispose();

            const tipBeadGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
            const tipBead = makeMesh(`lure_barbel_tip_${side}`, tipBeadGeo, matCore, false);
            tipBead.position.set(sgn * 0.072 * S, -L.crownDrop - 0.048 * S, 0.004 * S);
            corePivot.add(tipBead);
            tipBeadGeo.dispose();
        }

        // Asymmetric seabed barnacle cluster clinging to rear-left plinth edge
        for (const [bi, bx, bz, br, bh] of [
            [1, -0.078, -0.048, 0.019, 0.024],
            [2, -0.096, -0.022, 0.014, 0.018],
            [3, -0.062, -0.068, 0.013, 0.016]
        ]) {
            const barnGeo = makeLatheProfile([
                [0, 0], [br * S, 0], [br * 0.62 * S, bh * S], [br * 0.42 * S, bh * 0.82 * S], [0, bh * 0.72 * S]
            ], 9);
            const barn = makeMesh(`lure_plinth_barnacle_${bi}`, barnGeo, matBarnacle);
            barn.position.set(bx * S, L.plinthH - 0.012 * S, bz * S);
            barn.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(barn);
            barnGeo.dispose();
        }
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.plinthH + L.stalkArchH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_lure_glow', corePivot, [0, -L.bulbCenterDrop, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lure_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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