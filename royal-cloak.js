// Asset: royal_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (Rigid-Soft Decoupled Cape) | Archetype: wearable_accessory (#5)

export const meta = {
    id: 'royal_cloak',
    name: 'Royal Sovereign Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_cape'],
    sceneTags: ['cloak', 'cape', 'royal', 'medieval', 'paladin', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sovereign', options: ['crimson_sovereign', 'sapphire_regent', 'emerald_archduke'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasErmineMantle: { type: 'boolean', group: 'structure', default: true },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sovereign', values: { colorway: 'crimson_sovereign', pauldronsTier: 2, openAmount: 0.0, hasErmineMantle: true, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Court Mantle', values: { colorway: 'crimson_sovereign', pauldronsTier: 1, openAmount: 0.0, hasErmineMantle: false, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Regalia', values: { colorway: 'sapphire_regent', pauldronsTier: 3, openAmount: 0.4, hasErmineMantle: true, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Regent', values: { colorway: 'sapphire_regent', pauldronsTier: 2, openAmount: 0.6, hasErmineMantle: true, hasRibbon: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Windswept Archduke', values: { colorway: 'emerald_archduke', pauldronsTier: 1, openAmount: 0.8, hasErmineMantle: false, hasRibbon: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_crown', 'paladin_helm', 'sovereign_scepter', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLoftSurface, makeSubdividedSheet, makeCurvedPatch,
        makeFaceted, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube, registerJoint,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sovereign', 'sapphire_regent', 'emerald_archduke'], 'crimson_sovereign');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasErmineMantle = options.hasErmineMantle !== undefined ? Boolean(options.hasErmineMantle) : true;
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasErmineMantle, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        crimson_sovereign: { velvet: '#9E1F32', lining: '#441222', gold: '#D4A24C', gem: '#FF3B6B' },
        sapphire_regent: { velvet: '#1F4B9E', lining: '#122248', gold: '#DCC078', gem: '#00E5FF' },
        emerald_archduke: { velvet: '#1E6B47', lining: '#103626', gold: '#CFA046', gem: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_sovereign;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const collarHalfW = Math.max(0.22, clr.collarHalfW || 0.24) * S;
    const shoulderArchLiftY = Math.max(0.045, clr.shoulderArchLiftY || 0.06) * S;
    const backClearZ = Math.max(0.052, clr.backClearZ || 0.055) * S;

    const L = strictLayout({
        S,
        collarHalfW,
        shoulderArchLiftY,
        backClearZ,
        collarY: (clr.pauldronClearY || 0.04) * S,
        collarH: 0.135 * S,
        collarThick: 0.022 * S,
        capeW: collarHalfW * 2.65,
        capeH: 0.96 * S,
        capeThick: 0.016 * S,
        capeTopRatio: clamp((collarHalfW * 1.95) / (collarHalfW * 2.65), 0.62, 0.82, 0.72),
        capeCurveZ: (0.068 + openAmount * 0.14) * S,
        capeSlopeZ: (0.075 + openAmount * 0.19) * S,
        yokeW: collarHalfW * 1.32,
        yokeH: 0.155 * S,
        yokeD: 0.036 * S,
        rClasp: 0.042 * S,
        rGem: 0.022 * S,
        rCoreGem: 0.028 * S,
        rRivet: 0.008 * S,
        rChain: 0.0075 * S
    });

    const matVelvet = makeMat('mat_cloak_velvet', 'primary_surface', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_cloak_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.56, metalness: 0.06,
        microTexture: true, microKind: 'cloth'
    });
    const matErmine = makeMat('mat_ermine_fur', 'cloth_accent', {
        color: '#F6EFE2', roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth', side: THREE.DoubleSide
    });
    const matErmineSpot = makeMat('mat_ermine_spot', 'secondary_trim', {
        color: '#23262E', roughness: 0.88, metalness: 0.02
    });
    const matGold = makeMat('mat_royal_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_mount_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGem = makeMat('mat_royal_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.14,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_royal_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B111C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F7DC94';
        ctx.lineWidth = w * 0.014;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
        }

        ctx.fillStyle = '#F4C96B';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.26);
        ctx.lineTo(cx - r * 0.50, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.26);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF3CC';
        for (const [px, py] of [[-0.50, -0.22], [0, -0.40], [0.50, -0.22]]) {
            ctx.beginPath();
            ctx.arc(cx + px * r, cy + py * r, r * 0.065, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillRect(cx - r * 0.42, cy + r * 0.30, r * 0.84, r * 0.09);
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_sovereign;
        if (matByName.mat_cloak_velvet) matByName.mat_cloak_velvet.color.set(p.velvet);
        if (matByName.mat_cloak_lining) matByName.mat_cloak_lining.color.set(p.lining);
        if (matByName.mat_royal_gold) matByName.mat_royal_gold.color.set(p.gold);
        if (matByName.mat_royal_gem) {
            matByName.mat_royal_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_royal_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_royal_gem, p.gem, 1.35);
        }
    });

    // ---- 1. Rigid Collar & Back-Mount Yoke (collar_clasp_pivot) ----
    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ], {
        role: 'cape_collar', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    // Mounting backplate bridging z = 0 (-Z facing host back) into the collar yoke
    const mountBridge = makeMesh('collar_mount_pad', makeRoundedBox(L.yokeW * 0.56, L.yokeH * 0.62, L.backClearZ + 0.016 * S, 0.010 * S, 2, 2.4), matIron);
    mountBridge.position.set(0, -0.01 * S, -(L.backClearZ * 0.5) + 0.004 * S);
    collarClaspPivot.add(mountBridge);

    // Sculpted high royal standing collar arch clearing shoulder/pauldron span
    const collarArcPts = [];
    const collarSegs = 12;
    for (let i = 0; i <= collarSegs; i++) {
        const u = i / collarSegs;
        const ang = (u - 0.5) * Math.PI * 1.06;
        const px = Math.sin(ang) * L.collarHalfW;
        const pz = (Math.cos(ang) - 1.0) * (L.collarHalfW * 0.52) + 0.018 * S;
        const py = L.shoulderArchLiftY * (1.0 - Math.abs(u - 0.5) * 1.15) + 0.012 * S;
        collarArcPts.push([px, py, pz]);
    }

    const collarProfile = [
        [-L.collarThick * 0.5, -L.collarH * 0.36],
        [L.collarThick * 0.5, -L.collarH * 0.36],
        [L.collarThick * 0.72, L.collarH * 0.64],
        [-L.collarThick * 0.42, L.collarH * 0.64]
    ];
    const collarStations = [
        { t: 0.0, profile: collarProfile, scaleX: 0.72, scaleY: 0.52 },
        { t: 0.25, profile: collarProfile, scaleX: 0.92, scaleY: 0.85 },
        { t: 0.5, profile: collarProfile, scaleX: 1.0, scaleY: 1.08 },
        { t: 0.75, profile: collarProfile, scaleX: 0.92, scaleY: 0.85 },
        { t: 1.0, profile: collarProfile, scaleX: 0.72, scaleY: 0.52 }
    ];
    const collarArchGeo = makeLoftSurface(collarArcPts, collarStations, {
        tubularSeg: 18, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const collarArchMesh = markNamedPart(makeMesh('collar_arch_body', collarArchGeo, matVelvet));
    collarClaspPivot.add(collarArchMesh);

    const collarLinerPts = collarArcPts.map(([x, y, z]) => [x * 0.94, y - 0.004 * S, z - 0.012 * S]);
    const collarLinerMesh = makeMesh('collar_inner_liner', makeTaperedTube(collarLinerPts, [0.012 * S, 0.022 * S, 0.012 * S], 16, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }), matLining);
    collarClaspPivot.add(collarLinerMesh);

    const collarTopPts = collarArcPts.map(([x, y, z], idx) => {
        const u = idx / collarSegs;
        const hLift = L.collarH * (0.34 + 0.36 * Math.sin(u * Math.PI));
        return [x * 1.03, y + hLift, z + 0.010 * S];
    });
    const collarBotPts = collarArcPts.map(([x, y, z]) => [x * 1.02, y - L.collarH * 0.34, z + 0.008 * S]);
    collarClaspPivot.add(
        makeMesh('collar_rim_top', makeTaperedTube(collarTopPts, [0.009 * S, 0.013 * S, 0.009 * S], 18, 8), matGold),
        makeMesh('collar_rim_bot', makeTaperedTube(collarBotPts, [0.008 * S, 0.011 * S, 0.008 * S], 18, 8), matGold)
    );

    // Back heraldic yoke plate + recessed crest bay + royal decal + core gem
    const backYokePlate = markNamedPart(makeMesh('back_yoke_plate', makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, 2, 2.5, 0.84), matGold));
    backYokePlate.position.set(0, -0.018 * S, 0.018 * S);
    collarClaspPivot.add(backYokePlate);

    const backYokeRecess = makeMesh('back_yoke_recess', makeRecessedPanel(L.yokeW * 0.72, L.yokeH * 0.68, 0.016 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matLining);
    backYokeRecess.position.set(0, -0.018 * S, 0.036 * S);
    collarClaspPivot.add(backYokeRecess);

    mountSurfaceDecal('heraldry_decal', backYokePlate, decalCrest, [L.yokeH * 0.56, L.yokeH * 0.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.016 * S, conformToSurface: false
    });

    const crestFinial = makeMesh('crest_crown_finial', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.016 * S], [0.016 * S, 0.032 * S], [0.006 * S, 0.044 * S], [0, 0.046 * S]
    ], 8), matGold);
    crestFinial.position.set(0, L.yokeH * 0.44 - 0.018 * S, 0.034 * S);
    collarClaspPivot.add(crestFinial);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarClaspPivot, [0, -0.018 * S, 0.052 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('crest_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), matGem, false));

    // Chunky 1.5x yoke corner rivets
    const rivetCoords = [
        [-L.yokeW * 0.39, L.yokeH * 0.30],
        [L.yokeW * 0.39, L.yokeH * 0.30],
        [-L.yokeW * 0.34, -L.yokeH * 0.32],
        [L.yokeW * 0.34, -L.yokeH * 0.32]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const rivet = makeMesh(`collar_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matGold);
        rivet.position.set(rx, ry - 0.018 * S, 0.036 * S);
        collarClaspPivot.add(rivet);
    }

    // Twin shoulder clasps & sculpted shoulder epaulettes (-X = anatomical Left, +X = anatomical Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const claspX = sgn * L.collarHalfW * 0.92;
        const claspY = L.shoulderArchLiftY * 0.25 - 0.012 * S;
        const claspZ = -L.collarHalfW * 0.26 + 0.022 * S;

        const claspBase = markNamedPart(makeMesh(`clasp_base_${side}`, makeLatheProfile([
            [0, -0.012 * S], [L.rClasp, -0.010 * S], [L.rClasp * 1.06, 0.006 * S],
            [L.rClasp * 0.86, 0.018 * S], [0, 0.020 * S]
        ], 8), matGold));
        claspBase.rotation.set(Math.PI * 0.5, 0, 0);
        claspBase.position.set(claspX, claspY, claspZ);
        collarClaspPivot.add(claspBase);

        const claspBezel = makeMesh(`clasp_bezel_${side}`, new THREE.TorusGeometry(L.rClasp * 0.62, 0.007 * S, 6, 8), matGold);
        claspBezel.position.set(claspX, claspY, claspZ + 0.018 * S);
        collarClaspPivot.add(claspBezel);

        const claspGem = makeMesh(`clasp_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
        claspGem.position.set(claspX, claspY, claspZ + 0.024 * S);
        collarClaspPivot.add(claspGem);

        const epaulette = makeMesh(`shoulder_epaulette_${side}`, makeCurvedPatch(0.115 * S, 0.072 * S, 0.014 * S, 1.4 / S, 0.8 / S, { segX: 8, segY: 6, oval: 0.65 }), matGold);
        epaulette.position.set(sgn * (L.collarHalfW * 0.72), L.shoulderArchLiftY * 0.62 + 0.018 * S, -L.collarHalfW * 0.14 + 0.018 * S);
        epaulette.rotation.set(-0.45, sgn * 0.35, -sgn * 0.22);
        collarClaspPivot.add(epaulette);
    }

    // Draped catenary gold chains across back yoke
    const chainUpperPts = [
        [-L.collarHalfW * 0.84, L.shoulderArchLiftY * 0.18 - 0.018 * S, -L.collarHalfW * 0.18 + 0.036 * S],
        [-L.collarHalfW * 0.42, -0.048 * S, 0.044 * S],
        [0, -0.078 * S, 0.052 * S],
        [L.collarHalfW * 0.42, -0.048 * S, 0.044 * S],
        [L.collarHalfW * 0.84, L.shoulderArchLiftY * 0.18 - 0.018 * S, -L.collarHalfW * 0.18 + 0.036 * S]
    ];
    const chainLowerPts = [
        [-L.collarHalfW * 0.76, -0.032 * S, -L.collarHalfW * 0.12 + 0.038 * S],
        [-L.collarHalfW * 0.38, -0.095 * S, 0.048 * S],
        [0, -0.125 * S, 0.056 * S],
        [L.collarHalfW * 0.38, -0.095 * S, 0.048 * S],
        [L.collarHalfW * 0.76, -0.032 * S, -L.collarHalfW * 0.12 + 0.038 * S]
    ];
    collarClaspPivot.add(
        makeMesh('clasp_chain_upper', makeTaperedTube(chainUpperPts, L.rChain, 18, 6), matGold),
        makeMesh('clasp_chain_lower', makeTaperedTube(chainLowerPts, L.rChain * 0.82, 18, 6), matGold)
    );

    // Optional Royal Ermine Fur Shoulder Mantle (structure knob)
    if (hasErmineMantle) {
        const mantleW = L.collarHalfW * 2.28;
        const mantleH = 0.23 * S;
        const mantleGeo = makeSubdividedSheet(mantleW, mantleH, 0.024 * S, {
            segX: 14, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.0,
            curveZ: 0.028 * S, slopeZ: 0.036 * S, wrapCurvX: 0.72 / S,
            pleatAmp: 0.008 * S, pleatCount: 6, centered: false
        });
        const mantleMesh = markNamedPart(makeMesh('ermine_mantle_body', mantleGeo, matErmine));
        mantleMesh.position.set(0, -0.022 * S, 0.026 * S);
        mantleMesh.receiveShadow = false;
        collarClaspPivot.add(mantleMesh);

        const trimPts = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const x = (u - 0.5) * mantleW;
            const zWrap = -0.5 * (0.72 / S) * x * x;
            trimPts.push([x, -0.022 * S - mantleH + 0.006 * S, 0.026 * S + 0.036 * S + zWrap + 0.010 * S]);
        }
        collarClaspPivot.add(makeMesh('ermine_trim_cord', makeTaperedTube(trimPts, 0.0085 * S, 16, 6), matGold));

        const spotOffsets = [
            [-0.22, -0.10], [-0.08, -0.15], [0.08, -0.15], [0.22, -0.10],
            [-0.16, -0.19], [0.16, -0.19]
        ];
        for (const [idx, [sx, sy]] of spotOffsets.entries()) {
            const px = sx * S * (L.collarHalfW / (0.24 * S));
            const py = sy * S - 0.018 * S;
            const zWrap = -0.5 * (0.72 / S) * px * px;
            const tFrac = clamp(Math.abs(sy) / 0.23, 0, 1, 0.5);
            const pz = 0.026 * S + (0.036 * tFrac + 0.028 * Math.sin(tFrac * Math.PI)) * S + zWrap + 0.012 * S;
            const spot = makeMesh(`ermine_spot_${idx + 1}`, makeRoundedBox(0.012 * S, 0.032 * S, 0.009 * S, 0.004 * S, 1, 2.2), matErmineSpot);
            spot.position.set(px, py, pz);
            collarClaspPivot.add(spot);
        }
    }

    // ---- 2. Soft Skinned Royal Velvet Cape (cape_pivot -> cape_1..3_bone) ----
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarClaspPivot, [0, -0.018 * S, 0.010 * S], {
        role: 'cape_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeW, L.capeH, L.capeThick, {
        segX: 16, segY: 14,
        topWidthRatio: L.capeTopRatio,
        bottomWidthRatio: 1.0,
        curveZ: L.capeCurveZ,
        slopeZ: L.capeSlopeZ,
        wrapCurvX: 0.55 / S,
        pleatAmp: 0.018 * S,
        pleatCount: 5,
        centered: false
    });

    const capeRig = bindAutoSkinByAxis('royal_cape_drape', capeGeo, matVelvet, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capePivot, shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const b of capeRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Bifurcated hem corner bones under cape_2_bone (-X = Left, +X = Right) + gold bullion tassels
    const midBone = capeRig.bones[1] || capeRig.bones[0];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, midBone, [
            sgn * L.capeW * 0.42, -L.capeH * 0.48, L.capeSlopeZ * 0.42
        ], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] }
        }));
        const tassel = makeMesh(`hem_tassel_${side}`, makeLatheProfile([
            [0, 0], [0.012 * S, -0.008 * S], [0.008 * S, -0.022 * S],
            [0.018 * S, -0.062 * S], [0.014 * S, -0.072 * S], [0, -0.074 * S]
        ], 8), matGold);
        hemBone.add(tassel);
    }

    // ---- 3. Optional Asymmetric Left-Shoulder Skinned Royal Ribbon (hasRibbon) ----
    if (hasRibbon) {
        const ribbonLPivot = markNamedPart(makeBonePivot('ribbon_l_pivot', collarClaspPivot, [
            -L.collarHalfW * 0.88, -0.032 * S, -L.collarHalfW * 0.16 + 0.036 * S
        ], {
            role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-10, 65], z: [-28, 22] }
        }));

        const ribLen = 0.62 * S;
        const ribSweepZ = (0.08 + openAmount * 0.18) * S;
        const ribbonPts = [
            [0, 0, 0],
            [-0.028 * S, -ribLen * 0.34, ribSweepZ * 0.42],
            [-0.048 * S, -ribLen * 0.68, ribSweepZ * 0.78],
            [-0.032 * S, -ribLen, ribSweepZ]
        ];
        const ribbonRig = makeSkinnedTube('royal_ribbon_l', ribbonPts, [0.022 * S, 0.028 * S, 0.026 * S, 0.016 * S], matGold, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonLPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 6
        });
        ribbonRig.mesh.receiveShadow = false;

        for (const rb of ribbonRig.bones) {
            registerJoint(rb, {
                role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-10, 65], z: [-25, 25] }
            });
        }

        const aglet = makeMesh('ribbon_aglet_l', makeLatheProfile([
            [0, 0], [0.012 * S, -0.006 * S], [0.008 * S, -0.026 * S], [0.016 * S, -0.056 * S], [0, -0.060 * S]
        ], 8), matGold);
        aglet.position.set(...ribbonRig.tipLocalPos);
        ribbonRig.tipBone.add(aglet);
    }

    // ---- 4. Standard Back-Mount Socket & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_cape_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0.01 * S, 0.01 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.11 * S, 0.09 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeH * 0.26, L.capeSlopeZ * 0.36],
        halfExtents: [L.capeW * 0.42, L.capeH * 0.26, 0.06 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_lower', type: 'box', parentNode: capeRig.bones[2] || capeRig.bones[0],
        center: [0, -L.capeH * 0.16, L.capeSlopeZ * 0.25],
        halfExtents: [L.capeW * 0.48, L.capeH * 0.24, 0.07 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            capeLength: Number(L.capeH.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4)),
            backClearance: Number(L.backClearZ.toFixed(4))
        }
    });
}