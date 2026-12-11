// Asset: pirate_tricorne_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Pirate Captain Tricorne Hat with double-walled skull-cleared crown,
// 3-corner lofted upturned brim, gold bullion trim, Jolly Roger crest decal, and swaying 3-bone plume.

export const meta = {
    id: 'pirate_tricorne_hat',
    name: 'Pirate Captain Tricorne Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'pirate_captain', 'swaying_plume'],
    sceneTags: ['pirate', 'hat', 'tricorne', 'wearable', 'headgear', 'nautical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'buccaneer_noir', options: ['buccaneer_noir', 'crimson_corsair', 'cursed_ghost'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.02 },
        brimFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        plumeCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Buccaneer Captain', values: { colorway: 'buccaneer_noir', fitClearance: 1.04, brimFlare: 1.0, plumeCount: 2, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Compact', values: { colorway: 'buccaneer_noir', fitClearance: 0.98, brimFlare: 0.85, plumeCount: 0, foldAmount: 0.5, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Admiral Crimson', values: { colorway: 'crimson_corsair', fitClearance: 1.12, brimFlare: 1.25, plumeCount: 3, foldAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Ghost', values: { colorway: 'cursed_ghost', fitClearance: 1.06, brimFlare: 1.1, plumeCount: 2, foldAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Windswept', values: { colorway: 'crimson_corsair', fitClearance: 1.02, brimFlare: 1.15, plumeCount: 1, foldAmount: 0.75, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['pirate_cutlass_saber', 'buccaneer_eyepatch', 'captain_longcoat_cape', 'nautical_spyglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox, makeBeveledExtrude, makeFaceted,
        makeFeatherGeo, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['buccaneer_noir', 'crimson_corsair', 'cursed_ghost'], 'buccaneer_noir');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const brimFlare = clamp(options.brimFlare, 0.85, 1.25, 1.0);
    const plumeCount = clampInt(options.plumeCount, 0, 3, 2);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimFlare, plumeCount, foldAmount, nightMode, scale: S });

    const PALETTES = {
        buccaneer_noir: {
            leather: '#322B28', liner: '#241D1B', band: '#8F2432', brass: '#D4A24C',
            plumeMain: '#FFF6E5', plumeAccent: '#C93B4B', gem: '#FF9E2C', rope: '#B89562'
        },
        crimson_corsair: {
            leather: '#5A2229', liner: '#2B1618', band: '#283B5E', brass: '#DFB054',
            plumeMain: '#FFF6E5', plumeAccent: '#2F6FD6', gem: '#FF3B6B', rope: '#C9A875'
        },
        cursed_ghost: {
            leather: '#23323B', liner: '#172229', band: '#2E5B5E', brass: '#8FA39B',
            plumeMain: '#B9E8E0', plumeAccent: '#367A82', gem: '#00E5FF', rope: '#6D8C85'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.buccaneer_noir;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42;
    const clr = evalWearableClearance('hat', {
        headH, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0
    });

    const innerRx = Math.max(0.115, clr.innerRx || 0.125) * S;
    const innerRz = Math.max(0.122, clr.innerRz || 0.132) * S;
    const wallT = 0.017 * S;
    const crownH = Math.max(0.148 * S, (clr.crownClearY || 0.088) * S + 0.056 * S);

    const L = strictLayout({
        S,
        innerRx,
        innerRz,
        outerRx: innerRx + wallT,
        outerRz: innerRz + wallT,
        wallT,
        crownH,
        bandBotY: 0.008 * S,
        bandTopY: 0.052 * S,
        brimFlare,
        plumeCount,
        foldAmount,
        rPipe: 0.0085 * S,
        rBtn: 0.015 * S,
        rMedallion: 0.036 * S
    });

    const matLeather = makeMat('mat_hat_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_hat_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
    });
    const matBand = makeMat('mat_hat_band', 'cloth_accent', {
        color: pal.band, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_nautical_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPlumeMain = makeMat('mat_plume_main', 'cloth_accent', {
        color: pal.plumeMain, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPlumeAccent = makeMat('mat_plume_accent', 'secondary_trim', {
        color: pal.plumeAccent, roughness: 0.60, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#231D1A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.065;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.25, cy + h * 0.22);
        ctx.lineTo(cx + w * 0.25, cy - h * 0.16);
        ctx.moveTo(cx + w * 0.25, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.25, cy - h * 0.16);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.06, w * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.11, cy + h * 0.04, w * 0.22, h * 0.14);

        ctx.fillStyle = '#1E1816';
        ctx.beginPath();
        ctx.arc(cx - w * 0.075, cy - h * 0.06, w * 0.046, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.075, cy - h * 0.06, w * 0.046, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, cy + h * 0.01);
        ctx.lineTo(cx - w * 0.032, cy + h * 0.07);
        ctx.lineTo(cx + w * 0.032, cy + h * 0.07);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#231D1A';
        ctx.lineWidth = w * 0.018;
        for (let t = -1; t <= 1; t++) {
            ctx.beginPath();
            ctx.moveTo(cx + t * w * 0.045, cy + h * 0.11);
            ctx.lineTo(cx + t * w * 0.045, cy + h * 0.18);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.20,
        nightEmissive: pal.gem, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.buccaneer_noir;
        if (matByName.mat_hat_leather) matByName.mat_hat_leather.color.set(p.leather);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.band);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_nautical_rope) matByName.mat_nautical_rope.color.set(p.rope);
        if (matByName.mat_plume_main) matByName.mat_plume_main.color.set(p.plumeMain);
        if (matByName.mat_plume_accent) matByName.mat_plume_accent.color.set(p.plumeAccent);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(p.gem);
            setDayEmissive(matByName.mat_gem_core, p.gem, 0.22);
            setNightEmissive(matByName.mat_gem_core, p.gem, 1.45);
        }
        if (matByName.mat_crest_decal) {
            setNightEmissive(matByName.mat_crest_decal, p.gem, 0.35);
        }
    });

    // 1. Primary Double-Walled Crown (watertight lathe shell preserving inner skull clearance)
    const zScale = L.outerRz / L.outerRx;
    const crownPairs = [
        [0, L.crownH],
        [L.outerRx * 0.44, L.crownH * 0.99],
        [L.outerRx * 0.78, L.crownH * 0.89],
        [L.outerRx * 0.92, L.crownH * 0.68],
        [L.outerRx * 0.97, L.crownH * 0.36],
        [L.outerRx * 1.00, 0.008 * S],
        [L.outerRx * 0.98, -0.005 * S],
        [L.innerRx + L.wallT * 0.45, -0.009 * S],
        [L.innerRx, -0.004 * S],
        [L.innerRx, L.crownH * 0.26],
        [L.innerRx * 0.95, L.crownH * 0.64],
        [L.innerRx * 0.68, L.crownH * 0.84],
        [0, L.crownH * 0.87]
    ];
    const crownMesh = markNamedPart(makeMesh(
        'hat_crown_shell',
        makeLatheProfile(crownPairs, 32, [1.0, 1.0, zScale], 38),
        matLeather
    ));
    animGroup.add(crownMesh);

    const sweatbandPairs = [
        [L.innerRx + 0.001 * S, 0.002 * S],
        [L.innerRx + 0.006 * S, 0.002 * S],
        [L.innerRx + 0.006 * S, 0.030 * S],
        [L.innerRx + 0.001 * S, 0.030 * S],
        [L.innerRx + 0.001 * S, 0.002 * S]
    ];
    const sweatbandMesh = makeMesh(
        'hat_inner_sweatband',
        makeLatheProfile(sweatbandPairs, 28, [1.0, 1.0, zScale], 30),
        matLiner
    );
    animGroup.add(sweatbandMesh);

    // 2. Continuous 3-Corner Upturned Tricorne Brim + Gold Bullion Piping
    const brimSegs = 42;
    const brimPath = [];
    const brimStations = [];
    const goldPipingPts = [];

    const evalBrimParams = (theta) => {
        const tri = Math.cos(3 * theta);
        const flap = 0.5 * (1 - tri);
        const len = (0.112 + 0.036 * (1 - flap)) * L.brimFlare * S;
        const curl = 0.30 + 1.02 * Math.pow(flap, 0.85);
        const baseY = 0.004 * S + 0.006 * S * flap;
        return { len, curl, flap, baseY };
    };

    const evalBrimPoint = (theta, frac, normalLift = 0) => {
        const { len, curl, baseY } = evalBrimParams(theta);
        const sx = Math.sin(theta);
        const cz = Math.cos(theta);
        const rBaseX = L.outerRx * 0.96;
        const rBaseZ = L.outerRz * 0.96;
        const f = clamp(frac, 0, 1, 0.5);
        const ang = curl * (0.45 + 0.55 * f);
        const outRad = f * len * Math.cos(ang);
        const outUp = f * len * Math.sin(ang) + 0.012 * S * Math.sin(f * Math.PI) * 0.35;
        const nRad = -Math.sin(ang) * normalLift;
        const nUp = Math.cos(ang) * normalLift;
        return [
            (rBaseX + outRad + nRad) * sx,
            baseY + outUp + nUp,
            (rBaseZ + outRad + nRad) * cz
        ];
    };

    const brimHalfT = 0.0085 * S;
    for (let i = 0; i < brimSegs; i++) {
        const theta = (i / brimSegs) * Math.PI * 2;
        const sx = Math.sin(theta);
        const cz = Math.cos(theta);
        const { len, curl, baseY } = evalBrimParams(theta);
        brimPath.push([L.outerRx * 0.96 * sx, baseY, L.outerRz * 0.96 * cz]);

        const midLen = len * 0.52;
        const aMid = curl * 0.62;
        const aEnd = curl;
        const midOut = midLen * Math.cos(aMid);
        const midUp = midLen * Math.sin(aMid);
        const endOut = len * Math.cos(aEnd);
        const endUp = len * Math.sin(aEnd);
        const nxMid = Math.cos(aMid) * brimHalfT;
        const nyMid = -Math.sin(aMid) * brimHalfT;
        const nxEnd = Math.cos(aEnd) * brimHalfT * 0.92;
        const nyEnd = -Math.sin(aEnd) * brimHalfT * 0.92;

        // Profile coords: [px = along N (+Y up), py = along B (+radial outward)]
        const prof = [
            [brimHalfT * 1.15, -0.016 * S],
            [midUp + nxMid, midOut + nyMid],
            [endUp + nxEnd * 0.9, endOut + nyEnd * 0.9],
            [endUp + brimHalfT * 0.25 * Math.sin(aEnd), endOut + brimHalfT * 0.45 * Math.cos(aEnd)],
            [endUp - nxEnd * 0.9, endOut - nyEnd * 0.9],
            [midUp - nxMid, midOut - nyMid],
            [-brimHalfT * 1.15, -0.016 * S],
            [0, -0.020 * S]
        ];
        brimStations.push({ t: i / brimSegs, profile: prof, scaleX: 1, scaleY: 1 });
        goldPipingPts.push([
            (L.outerRx * 0.96 + endOut + brimHalfT * 0.25 * Math.cos(aEnd)) * sx,
            baseY + endUp + brimHalfT * 0.25 * Math.sin(aEnd),
            (L.outerRz * 0.96 + endOut + brimHalfT * 0.25 * Math.cos(aEnd)) * cz
        ]);
    }

    const brimMesh = markNamedPart(makeMesh(
        'tricorne_brim_main',
        makeLoftSurface(brimPath, brimStations, { tubularSeg: brimSegs, radialSeg: 8, closed: true, normalHint: [0, 1, 0] }),
        matLeather
    ));
    animGroup.add(brimMesh);

    const pipingMesh = markNamedPart(makeMesh(
        'tricorne_gold_piping',
        makeTaperedTube(goldPipingPts, L.rPipe, 56, 8, { closed: true, profile: 'round' }),
        matBrass
    ));
    animGroup.add(pipingMesh);

    // 3. Secondary Mass — Velvet Hatband, Gold Cords & Front Brass Buckle
    const bandR = L.outerRx + 0.007 * S;
    const bandPairs = [
        [bandR * 0.97, L.bandBotY],
        [bandR, L.bandBotY + 0.004 * S],
        [bandR * 0.995, L.bandTopY - 0.004 * S],
        [bandR * 0.96, L.bandTopY],
        [L.outerRx * 0.94, L.bandTopY],
        [L.outerRx * 0.94, L.bandBotY],
        [bandR * 0.97, L.bandBotY]
    ];
    const hatBandMesh = markNamedPart(makeMesh(
        'hat_band_velvet',
        makeLatheProfile(bandPairs, 32, [1.0, 1.0, zScale], 32),
        matBand
    ));
    animGroup.add(hatBandMesh);

    for (const [cIdx, cordY] of [[1, L.bandBotY + 0.003 * S], [2, L.bandTopY - 0.003 * S]]) {
        const cordPts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            cordPts.push([
                (bandR + 0.0025 * S) * Math.sin(a),
                cordY,
                (bandR + 0.0025 * S) * zScale * Math.cos(a)
            ]);
        }
        animGroup.add(makeMesh(
            `hat_band_cord_${cIdx}`,
            makeTaperedTube(cordPts, 0.0042 * S, 36, 6, { closed: true }),
            matBrass
        ));
    }

    // Front brass buckle on the hatband (+Z)
    const buckleZ = (bandR + 0.004 * S) * zScale;
    const buckleY = (L.bandBotY + L.bandTopY) * 0.5;
    const bw = 0.044 * S;
    const bh = 0.036 * S;
    const bt = 0.009 * S;
    const bucklePts = [
        [-bw * 0.5, -bh * 0.5], [bw * 0.5, -bh * 0.5],
        [bw * 0.5, bh * 0.5], [-bw * 0.5, bh * 0.5]
    ];
    const buckleHole = [
        [-bw * 0.5 + bt, -bh * 0.5 + bt], [bw * 0.5 - bt, -bh * 0.5 + bt],
        [bw * 0.5 - bt, bh * 0.5 - bt], [-bw * 0.5 + bt, bh * 0.5 - bt]
    ];
    const buckleFrame = markNamedPart(makeMesh(
        'front_buckle_frame',
        makeBeveledExtrude(bucklePts, 0.011 * S, 0.003 * S, { cornerRadius: 0.006 * S, holes: [buckleHole] }),
        matBrass
    ));
    buckleFrame.position.set(0, buckleY, buckleZ);
    const bucklePin = makeMesh(
        'front_buckle_pin',
        makeRoundedBox(0.022 * S, 0.006 * S, 0.010 * S, 0.0025 * S, 2, 2.3),
        matBrass
    );
    bucklePin.position.set(-0.004 * S, buckleY, buckleZ + 0.004 * S);
    animGroup.add(buckleFrame, bucklePin);

    // 4. Hero Focal — Front Jolly Roger Medallion + Circular Canvas Decal + Night Eye Gems
    const medY = L.bandTopY + 0.034 * S;
    const medZ = (L.outerRx * 0.96) * zScale + 0.004 * S;
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion * 0.96, -0.008 * S],
        [L.rMedallion, -0.002 * S], [L.rMedallion, 0.006 * S],
        [L.rMedallion * 0.90, 0.009 * S], [0, 0.009 * S]
    ], 24);
    medGeo.rotateX(Math.PI * 0.5);
    const medBase = markNamedPart(makeMesh('crest_medallion_base', medGeo, matBrass));
    medBase.position.set(0, medY, medZ);
    animGroup.add(medBase);

    const bezelPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rMedallion * 0.98, Math.sin(a) * L.rMedallion * 0.98, 0.006 * S]);
    }
    const medBezel = makeMesh('crest_medallion_bezel', makeTaperedTube(bezelPts, 0.0045 * S, 28, 6, { closed: true }), matBrass);
    medBezel.position.set(0, medY, medZ);
    animGroup.add(medBezel);

    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('crest_medallion_decal', medBase, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const eyeGem = makeMesh(
            `crest_eye_gem_${tag}`,
            makeFaceted(new THREE.OctahedronGeometry(0.0042 * S, 0)),
            matGem,
            false
        );
        eyeGem.position.set(sx * 0.0065 * S, medY + 0.004 * S, medZ + 0.0125 * S);
        animGroup.add(eyeGem);
    }

    // 5. Three Cockade Buttons & Gold Loop Straps on the Upturned Tricorne Flaps
    const flapDefs = [
        { tag: 'l', theta: Math.PI / 3 },
        { tag: 'r', theta: -Math.PI / 3 },
        { tag: 'back', theta: Math.PI }
    ];
    for (const fDef of flapDefs) {
        const pBtn = evalBrimPoint(fDef.theta, 0.68, -0.002 * S);
        const pStrapTop = evalBrimPoint(fDef.theta, 0.92, 0.002 * S);
        const btnGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rBtn * 0.85, -0.008 * S],
            [L.rBtn, 0], [L.rBtn * 0.72, 0.007 * S], [0, 0.009 * S]
        ], 14);
        btnGeo.rotateX(Math.PI * 0.5);
        const btn = markNamedPart(makeMesh(`cockade_btn_${fDef.tag}`, btnGeo, matBrass));
        btn.position.set(pBtn[0], pBtn[1], pBtn[2]);
        btn.rotation.y = fDef.theta;
        animGroup.add(btn);

        const strap = makeMesh(
            `cockade_loop_${fDef.tag}`,
            makeTaperedTube([pBtn, pStrapTop], [0.0055 * S, 0.0055 * S], 8, 6, { profile: 'strap', aspect: 0.45 }),
            matBrass
        );
        animGroup.add(strap);
    }

    // 6. Back-3/4 Polish — Rear Captain's Ribbon Bow & Asymmetric Right-Side Nautical Rope Knot
    const backBowZ = -(bandR + 0.005 * S) * zScale;
    const backBowY = (L.bandBotY + L.bandTopY) * 0.5;
    const bowKnot = markNamedPart(makeMesh(
        'back_bow_knot',
        makeRoundedBox(0.028 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.4),
        matBand
    ));
    bowKnot.position.set(0, backBowY, backBowZ);
    animGroup.add(bowKnot);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const bowWing = makeMesh(
            `back_bow_${tag}`,
            makeRoundedBox(0.046 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.82),
            matBand
        );
        bowWing.position.set(sx * 0.032 * S, backBowY + 0.002 * S, backBowZ - 0.004 * S);
        bowWing.rotation.set(0.08, -sx * 0.24, sx * 0.16);
        animGroup.add(bowWing);
    }

    // Asymmetric right-side nautical rope knot (-X side balancing left-side plume)
    const ropeBase = evalBrimPoint(-Math.PI * 0.48, 0.44, 0.004 * S);
    const ropeKnot = markNamedPart(makeMesh(
        'side_rope_knot_r',
        makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matRope
    ));
    ropeKnot.position.set(ropeBase[0], ropeBase[1], ropeBase[2]);
    const ropeTail = makeMesh(
        'side_rope_tail_r',
        makeTaperedTube([
            ropeBase,
            [ropeBase[0] - 0.024 * S, ropeBase[1] - 0.022 * S, ropeBase[2] - 0.028 * S],
            [ropeBase[0] - 0.032 * S, ropeBase[1] - 0.052 * S, ropeBase[2] - 0.044 * S]
        ], [0.0065 * S, 0.0055 * S, 0.004 * S], 10, 6),
        matRope
    );
    animGroup.add(ropeKnot, ropeTail);

    // Tertiary hatband brass rivets
    const rivetAngles = [0.65, -0.65, 2.35, -2.35];
    for (const [idx, ang] of rivetAngles.entries()) {
        const rStud = makeMesh(
            `brim_rivet_${idx + 1}`,
            makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.2),
            matBrass
        );
        rStud.position.set(
            (bandR + 0.002 * S) * Math.sin(ang),
            buckleY + (rand() - 0.5) * 0.003 * S,
            (bandR + 0.002 * S) * zScale * Math.cos(ang)
        );
        animGroup.add(rStud);
    }

    // 7. Hero Asymmetry & Articulation — Left-Side Brooch + Swaying 3-Bone Plume Chain
    if (L.plumeCount >= 1) {
        const plumeOrigin = evalBrimPoint(Math.PI * 0.40, 0.50, 0.005 * S);
        const broochBase = markNamedPart(makeMesh(
            'plume_brooch_base',
            makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.007 * S, 2, 2.5),
            matBrass
        ));
        broochBase.position.set(plumeOrigin[0], plumeOrigin[1], plumeOrigin[2]);
        broochBase.rotation.set(0.12, Math.PI * 0.40, -0.18);
        animGroup.add(broochBase);

        const broochGem = makeMesh(
            'plume_brooch_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)),
            matGem,
            false
        );
        broochGem.position.set(plumeOrigin[0] + 0.009 * S, plumeOrigin[1] + 0.004 * S, plumeOrigin[2] + 0.004 * S);
        animGroup.add(broochGem);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, plumeOrigin, {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-25, 25] },
            idleMotion: { swayAmpDeg: 6, swayHz: 1.35 }
        }));

        const plumeOffset = makeBoneOffset(
            plumePivot,
            'plume_fold_offset',
            [L.foldAmount * 0.36, 0, -L.foldAmount * 0.24],
            [0, 0, 0],
            { isPreview: true }
        );

        const mainPts = [
            [0, 0, 0],
            [0.032 * S, 0.075 * S, -0.025 * S],
            [0.068 * S, 0.145 * S, -0.095 * S],
            [0.088 * S, 0.175 * S, -0.195 * S],
            [0.096 * S, 0.145 * S, -0.285 * S]
        ];
        const mainRadii = [0.009 * S, 0.024 * S, 0.036 * S, 0.032 * S, 0.012 * S];
        const plumeRig = makeSkinnedTube('plume_primary_skin', mainPts, mainRadii, matPlumeMain, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumeOffset,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 0.30,
            normalHint: [0, 1, 0]
        });

        if (L.plumeCount >= 2) {
            const secFeather = markNamedPart(makeMesh(
                'plume_secondary',
                makeFeatherGeo(0.24 * S, 0.056 * S, 0.011 * S, {
                    side: 'l', droop: 0.045 * S, curveX: 0.032 * S, style: 'plume_phoenix'
                }),
                matPlumeAccent
            ));
            secFeather.rotation.set(-0.55, Math.PI + 0.34, 0.28);
            secFeather.position.set(0.005 * S, 0.010 * S, -0.005 * S);
            plumeRig.bones[0].add(secFeather);
        }

        if (L.plumeCount >= 3) {
            const tertFeather = markNamedPart(makeMesh(
                'plume_tertiary',
                makeFeatherGeo(0.19 * S, 0.046 * S, 0.009 * S, {
                    side: 'l', droop: 0.030 * S, curveX: -0.022 * S, style: 'avian_organic'
                }),
                matPlumeMain
            ));
            tertFeather.rotation.set(-0.82, Math.PI + 0.16, -0.15);
            tertFeather.position.set(-0.004 * S, 0.012 * S, 0.004 * S);
            plumeRig.bones[0].add(tertFeather);
        }
    }

    // 8. Standard Socket & Analytical Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });
    addCollider({
        name: 'col_pirate_hat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownH * 0.56, 0],
        halfExtents: [L.outerRx + 0.11 * L.brimFlare * S, L.crownH * 0.62, L.outerRz + 0.12 * L.brimFlare * S],
        layer: 'equipment'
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