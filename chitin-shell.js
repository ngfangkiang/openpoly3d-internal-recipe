// Asset: chitin_shell | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi segmented beetle chitin carapace pickup with bioluminescent core, optional horn spines, and collector's wax-sealed strap.

export const meta = {
    id: 'chitin_shell',
    name: 'Chitin Shell',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['chitin', 'shell', 'carapace', 'beetle', 'loot', 'pickup', 'crafting', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        segmentCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasEdgeSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Scarab Carapace',
            values: { rarity: 'epic', accentColor: '', archHeight: 1.0, segmentCount: 4, hasEdgeSpines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Beetle Husk',
            values: { rarity: 'common', accentColor: '', archHeight: 0.80, segmentCount: 3, hasEdgeSpines: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Titan Horned Carapace',
            values: { rarity: 'legendary', accentColor: '', archHeight: 1.25, segmentCount: 5, hasEdgeSpines: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Shell',
            values: { rarity: 'rare', accentColor: '#00E5FF', archHeight: 1.05, segmentCount: 4, hasEdgeSpines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Smooth Amber Dome',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', archHeight: 0.90, segmentCount: 5, hasEdgeSpines: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['venom_gland_vial', 'monster_fang_bundle', 'amber_resin_chunk', 'chitin_buckler_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.75, 1.30, 1.0);
    const segmentCount = clampInt(options.segmentCount, 3, 5, 4);
    const hasEdgeSpines = options.hasEdgeSpines !== undefined ? Boolean(options.hasEdgeSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, archHeight, segmentCount, hasEdgeSpines, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { shell: '#3E6B48', trim: '#294732', horn: '#C8B48A', ventral: '#3B332C', core: '#7AE582', strap: '#6E4726', brass: '#B89B5E', wax: '#9E3E3E' },
        rare: { shell: '#265985', trim: '#1B3A5C', horn: '#B8C4D0', ventral: '#2A303C', core: '#00E5FF', strap: '#5A3A22', brass: '#C4CCD6', wax: '#2F6FD6' },
        epic: { shell: '#51346E', trim: '#35214A', horn: '#D9C398', ventral: '#302536', core: '#FF9E2C', strap: '#5A3A22', brass: '#D4A24C', wax: '#B83358' },
        legendary: { shell: '#8A2835', trim: '#541822', horn: '#E6CFA0', ventral: '#332224', core: '#FFB830', strap: '#4A2E1B', brass: '#E6B84C', wax: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        archHeight,
        segmentCount,
        hasEdgeSpines,
        halfW: 0.195 * S,
        halfD: 0.245 * S,
        domeH: 0.185 * S * archHeight,
        baseH: 0.036 * S,
        rimH: 0.044 * S,
        rCore: 0.034 * S,
        rMedallion: 0.036 * S
    });

    const matShell = makeMat('mat_chitin_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.28, metalness: 0.14,
        clearcoat: 0.45, clearcoatRoughness: 0.22,
        microKind: 'scales', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.08,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_chitin_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.62, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matVentral = makeMat('mat_chitin_ventral', 'stone_mineral', {
        color: pal.ventral, roughness: 0.86, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matStrap = makeMat('mat_collector_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_specimen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWax = makeMat('mat_specimen_wax', 'wood_natural', {
        color: pal.wax, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matCore = makeMat('mat_chitin_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_specimen_glyph', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B141C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F2D07E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F7DF9C';
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.04, w * 0.16, h * 0.20, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3B141C';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.14);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.stroke();

        ctx.strokeStyle = '#F7DF9C';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.07, cy - h * 0.14);
        ctx.quadraticCurveTo(cx - w * 0.16, cy - h * 0.26, cx - w * 0.05, cy - h * 0.30);
        ctx.moveTo(cx + w * 0.07, cy - h * 0.14);
        ctx.quadraticCurveTo(cx + w * 0.16, cy - h * 0.26, cx + w * 0.05, cy - h * 0.30);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_chitin_shell) matByName.mat_chitin_shell.color.set(p.shell);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_chitin_horn) matByName.mat_chitin_horn.color.set(p.horn);
        if (matByName.mat_chitin_ventral) matByName.mat_chitin_ventral.color.set(p.ventral);
        if (matByName.mat_collector_strap) matByName.mat_collector_strap.color.set(p.strap);
        if (matByName.mat_specimen_brass) matByName.mat_specimen_brass.color.set(p.brass);
        if (matByName.mat_specimen_wax) matByName.mat_specimen_wax.color.set(p.wax);
        if (matByName.mat_chitin_core) {
            matByName.mat_chitin_core.color.set(glow);
            setDayEmissive(matByName.mat_chitin_core, glow, 0.32);
            setNightEmissive(matByName.mat_chitin_core, glow, 1.45);
        }
    });

    const evalWidthFactor = (zNorm) => {
        const clamped = Math.max(-0.98, Math.min(0.98, zNorm));
        return Math.sqrt(Math.max(0.05, 1 - clamped * clamped * 0.90)) * (1 + 0.06 * clamped - 0.05 * clamped * clamped);
    };

    const evalHeightFactor = (zNorm) => {
        const clamped = Math.max(-0.98, Math.min(0.98, zNorm));
        return Math.pow(Math.max(0.05, 1 - clamped * clamped * 0.88), 0.56);
    };

    const evalShellPoint = (zNorm, angRad, radialOffset = 0) => {
        const rx = L.halfW * evalWidthFactor(zNorm) + radialOffset;
        const ry = L.domeH * evalHeightFactor(zNorm) + radialOffset;
        return [
            Math.sin(angRad) * rx,
            L.baseH * 0.62 + Math.cos(angRad) * ry,
            zNorm * L.halfD
        ];
    };

    const makeDomeProfile = (rx, ry, baseY, seg = 14) => {
        const pts = [];
        for (let i = 0; i <= seg; i++) {
            const ang = -Math.PI * 0.5 + (i / seg) * Math.PI;
            pts.push([Math.sin(ang) * rx, baseY + Math.cos(ang) * ry]);
        }
        pts.push([rx * 0.82, baseY - 0.008 * S]);
        pts.push([-rx * 0.82, baseY - 0.008 * S]);
        return pts;
    };

    const makePlateArchProfile = (rx, ry, baseY, thick, halfSpanRad = Math.PI * 0.47, seg = 12) => {
        const pts = [];
        for (let i = 0; i <= seg; i++) {
            const ang = -halfSpanRad + (i / seg) * (halfSpanRad * 2);
            pts.push([Math.sin(ang) * rx, baseY + Math.cos(ang) * ry]);
        }
        for (let i = seg; i >= 0; i--) {
            const ang = -halfSpanRad + (i / seg) * (halfSpanRad * 2);
            pts.push([Math.sin(ang) * Math.max(0.01 * S, rx - thick), baseY + Math.cos(ang) * Math.max(0.01 * S, ry - thick)]);
        }
        return pts;
    };

    const baseAspectZ = L.halfD / L.halfW;
    const ventralBaseGeo = makeLatheProfile([
        [0, 0],
        [L.halfW * 0.90, 0],
        [L.halfW * 0.96, L.baseH * 0.52],
        [L.halfW * 0.86, L.baseH],
        [0, L.baseH]
    ], lodSeg(24, 16), [1.0, 1.0, baseAspectZ]);
    animGroup.add(markNamedPart(makeMesh('chitin_ventral_base', ventralBaseGeo, matVentral)));
    ventralBaseGeo.dispose();

    const marginalRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.halfW * 0.84, 0.005 * S],
        [L.halfW * 1.03, 0.009 * S],
        [L.halfW * 1.06, L.rimH * 0.56],
        [L.halfW * 0.95, L.rimH],
        [L.halfW * 0.82, L.rimH * 0.72],
        [L.halfW * 0.84, 0.005 * S]
    ], lodSeg(26, 18), [1.0, 1.0, baseAspectZ]));
    animGroup.add(markNamedPart(makeMesh('chitin_marginal_rim', marginalRimGeo, matTrim)));
    marginalRimGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const rz = (-0.28 + i * 0.56) * L.halfD;
        const rw = L.halfW * evalWidthFactor(rz / L.halfD) * 1.56;
        const ribGeo = makeRoundedBox(rw, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.3);
        const rib = makeMesh(`chitin_ventral_rib_${i + 1}`, ribGeo, matHorn);
        rib.position.set(0, 0.012 * S, rz);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const vaultPath = [];
    const vaultStations = [];
    const vaultSteps = 10;
    for (let i = 0; i <= vaultSteps; i++) {
        const t = i / vaultSteps;
        const zn = -0.94 + t * 1.88;
        vaultPath.push([0, 0, zn * L.halfD]);
        const rx = L.halfW * evalWidthFactor(zn) * 0.96;
        const ry = L.domeH * evalHeightFactor(zn) * 0.94;
        vaultStations.push({ t, profile: makeDomeProfile(rx, ry, L.baseH * 0.62, lodSeg(14, 10)), scaleX: 1, scaleY: 1 });
    }
    const vaultGeo = makeLoftSurface(vaultPath, vaultStations, {
        tubularSeg: lodSeg(20, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('chitin_core_vault', vaultGeo, matTrim)));
    vaultGeo.dispose();

    const pronotumPath = [];
    const pronotumStations = [];
    for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        const zn = 0.24 + t * 0.72;
        const flare = (1 - t) * 0.016 * S + 0.010 * S;
        pronotumPath.push([0, 0, zn * L.halfD]);
        const rx = L.halfW * evalWidthFactor(zn) + flare;
        const ry = L.domeH * evalHeightFactor(zn) + flare * 1.05;
        pronotumStations.push({ t, profile: makePlateArchProfile(rx, ry, L.baseH * 0.64, 0.018 * S, Math.PI * 0.47, lodSeg(12, 8)), scaleX: 1, scaleY: 1 });
    }
    const pronotumGeo = bakeConvexEdgeHighlight(makeLoftSurface(pronotumPath, pronotumStations, {
        tubularSeg: lodSeg(10, 8),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('chitin_pronotum_shield', pronotumGeo, matShell)));
    pronotumGeo.dispose();

    const pygidiumPath = [];
    const pygidiumStations = [];
    for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const zn = -0.95 + t * 0.34;
        const flare = t * 0.010 * S + 0.008 * S;
        pygidiumPath.push([0, 0, zn * L.halfD]);
        const rx = L.halfW * evalWidthFactor(zn) + flare;
        const ry = L.domeH * evalHeightFactor(zn) + flare;
        pygidiumStations.push({ t, profile: makePlateArchProfile(rx, ry, L.baseH * 0.64, 0.016 * S, Math.PI * 0.46, lodSeg(10, 8)), scaleX: 1, scaleY: 1 });
    }
    const pygidiumGeo = bakeConvexEdgeHighlight(makeLoftSurface(pygidiumPath, pygidiumStations, {
        tubularSeg: lodSeg(8, 6),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('chitin_pygidium_cap', pygidiumGeo, matShell)));
    pygidiumGeo.dispose();

    const tergiteSpanStart = -0.66;
    const tergiteSpanEnd = 0.28;
    const stepZ = (tergiteSpanEnd - tergiteSpanStart) / segmentCount;
    for (let i = 0; i < segmentCount; i++) {
        const z0 = tergiteSpanStart + i * stepZ - 0.04;
        const z1 = tergiteSpanStart + (i + 1) * stepZ + 0.03;
        const tierOffset = 0.008 * S + i * 0.0022 * S;
        const pPath = [];
        const pStations = [];
        for (let k = 0; k <= 3; k++) {
            const t = k / 3;
            const zn = z0 + t * (z1 - z0);
            const lipLift = (1 - t) * 0.014 * S;
            pPath.push([0, 0, zn * L.halfD]);
            const rx = L.halfW * evalWidthFactor(zn) + tierOffset + lipLift * 0.75;
            const ry = L.domeH * evalHeightFactor(zn) + tierOffset + lipLift;
            pStations.push({ t, profile: makePlateArchProfile(rx, ry, L.baseH * 0.64, 0.016 * S, Math.PI * 0.46, lodSeg(12, 8)), scaleX: 1, scaleY: 1 });
        }
        const plateMat = (i % 2 === 0) ? matShell : matTrim;
        const plateGeo = bakeConvexEdgeHighlight(makeLoftSurface(pPath, pStations, {
            tubularSeg: lodSeg(6, 5),
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        }));
        animGroup.add(markNamedPart(makeMesh(`chitin_tergite_${i + 1}`, plateGeo, plateMat)));
        plateGeo.dispose();

        const zMid = (z0 + z1) * 0.5;
        const topPt = evalShellPoint(zMid, 0, tierOffset + 0.008 * S);
        const keelLen = Math.max(0.038 * S, (z1 - z0) * L.halfD * 0.72);
        const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, keelLen, 0.008 * S, { segments: 2, smoothness: 2.2, taper: 0.62 }));
        const keel = makeMesh(`chitin_keel_ridge_${i + 1}`, keelGeo, matHorn);
        keel.position.set(0, topPt[1] - 0.004 * S, topPt[2]);
        keel.rotation.x = -zMid * 0.34 + (rand() - 0.5) * 0.04;
        animGroup.add(keel);
        keelGeo.dispose();
    }

    const coreZNorm = 0.48;
    const coreTopPt = evalShellPoint(coreZNorm, 0, 0.018 * S);
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rCore * 1.48, -0.014 * S],
        [L.rCore * 1.56, 0.006 * S],
        [L.rCore * 1.24, 0.022 * S],
        [L.rCore * 0.92, 0.018 * S],
        [L.rCore * 0.85, 0.0],
        [0, 0.0]
    ], lodSeg(12, 8)));
    const bezel = markNamedPart(makeMesh('chitin_core_bezel', bezelGeo, matBrass));
    bezel.position.set(0, coreTopPt[1] - 0.006 * S, coreTopPt[2]);
    bezel.rotation.x = 0.24;
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreTopPt[1] + 0.014 * S, coreTopPt[2] + 0.004 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.8 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore * 0.88, 0);
    rawCoreGeo.scale(1.0, 0.72, 1.12);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    corePivot.add(markNamedPart(makeMesh('chitin_essence_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const poreGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, zn, side] of [
        [1, -0.18, 1],
        [2, -0.18, -1],
        [3, -0.52, 1],
        [4, -0.52, -1]
    ]) {
        const pt = evalShellPoint(zn, side * Math.PI * 0.28, 0.013 * S);
        const pore = makeMesh(`chitin_glow_node_${idx}`, poreGeo, matCore, false);
        pore.position.set(pt[0], pt[1], pt[2]);
        pore.scale.set(0.85, 0.65, 1.25);
        animGroup.add(pore);
    }
    poreGeo.dispose();

    const strapZNorm = -0.34;
    const strapPts = [];
    for (let k = 0; k <= 12; k++) {
        const ang = -Math.PI * 0.48 + (k / 12) * Math.PI * 0.96;
        const embed = (k === 0 || k === 12) ? -0.012 * S : 0.022 * S;
        strapPts.push(evalShellPoint(strapZNorm + Math.sin(ang) * 0.06, ang, embed));
    }
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, lodSeg(18, 12), 6, { profile: 'strap', aspect: 0.42 });
    animGroup.add(markNamedPart(makeMesh('chitin_collector_strap', strapGeo, matStrap)));
    strapGeo.dispose();

    const bucklePt = evalShellPoint(strapZNorm - 0.04, -Math.PI * 0.30, 0.024 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    const buckle = makeMesh('chitin_strap_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    buckle.rotation.set(0.08, 0.14, 0.56);
    animGroup.add(buckle);
    buckleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [ri, rAng] of [[1, -Math.PI * 0.38], [2, Math.PI * 0.38]]) {
        const rp = evalShellPoint(strapZNorm, rAng, 0.024 * S);
        const rivet = makeMesh(`chitin_strap_rivet_${ri}`, rivetGeo, matBrass);
        rivet.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const medPt = evalShellPoint(strapZNorm + 0.04, Math.PI * 0.18, 0.020 * S);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rMedallion * 1.06, -0.014 * S],
        [L.rMedallion * 1.12, 0.004 * S],
        [L.rMedallion, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(16, 12)));
    const medallion = markNamedPart(makeMesh('chitin_specimen_medallion', medGeo, matWax));
    medallion.position.set(medPt[0], medPt[1] + 0.006 * S, medPt[2]);
    medallion.rotation.set(-0.10, 0.0, -0.26);
    animGroup.add(medallion);
    medGeo.dispose();

    const decalSize = L.rMedallion * 1.62;
    mountSurfaceDecal('chitin_specimen_decal', medallion, matDecal, [decalSize, decalSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    if (hasEdgeSpines) {
        const spineZList = [0.22, -0.14, -0.48];
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (const [si, zn] of spineZList.entries()) {
                const p0 = evalShellPoint(zn, sgn * Math.PI * 0.45, -0.018 * S);
                const p1 = evalShellPoint(zn - 0.06, sgn * Math.PI * 0.46, 0.026 * S);
                const p2 = [
                    p1[0] + sgn * (0.044 - si * 0.005) * S,
                    Math.max(0.036 * S, p1[1] + 0.022 * S),
                    p1[2] - 0.034 * S
                ];
                const spGeo = makeTaperedTube([p0, p1, p2], [0.018 * S, 0.012 * S, 0.004 * S], 8, 6);
                animGroup.add(makeMesh(`chitin_lateral_spine_${sideTag}_${si + 1}`, spGeo, matHorn));
                spGeo.dispose();
            }

            const h0 = evalShellPoint(0.76, sgn * Math.PI * 0.24, -0.016 * S);
            const h1 = [h0[0] + sgn * 0.024 * S, Math.max(0.040 * S, h0[1] + 0.018 * S), h0[2] + 0.052 * S];
            const h2 = [h1[0] - sgn * 0.014 * S, h1[1] + 0.036 * S, h1[2] + 0.044 * S];
            const hornGeo = makeTaperedTube([h0, h1, h2], [0.019 * S, 0.013 * S, 0.004 * S], 10, 7);
            animGroup.add(markNamedPart(makeMesh(`chitin_brow_horn_${sideTag}`, hornGeo, matHorn)));
            hornGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.domeH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chitin_shell', type: 'box', parentNode: animGroup, layer: 'pickup' });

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