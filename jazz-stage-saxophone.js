// Asset: jazz_stage_saxophone | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi concert jazz saxophone with S-neck, pearl keywork, bell guards, tripod stage stand / velvet studio plinth, and clip-on gooseneck mic.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'jazz_stage_saxophone',
    name: 'Jazz Stage Saxophone',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'display_showcase'],
    sceneTags: ['saxophone', 'jazz', 'music', 'instrument', 'brass', 'stage', 'concert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_gold', options: ['vintage_gold', 'midnight_black', 'silver_jazz', 'antique_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.62, max: 0.90, step: 0.04 },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        hasBellMic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Gold Stage Sax', values: { colorway: 'vintage_gold', accentColor: '', bodyLength: 0.74, hasStageStand: true, hasBellMic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Alto Plinth', values: { colorway: 'silver_jazz', accentColor: '', bodyLength: 0.62, hasStageStand: false, hasBellMic: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Copper Tenor Rig', values: { colorway: 'antique_copper', accentColor: '', bodyLength: 0.90, hasStageStand: true, hasBellMic: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Jazz Club Live', values: { colorway: 'midnight_black', accentColor: '#FF9E2C', bodyLength: 0.78, hasStageStand: true, hasBellMic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Acoustic Silver Soloist', values: { colorway: 'silver_jazz', accentColor: '#00E5FF', bodyLength: 0.70, hasStageStand: true, hasBellMic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_stage_microphone', 'acoustic_upright_bass', 'jazz_club_music_stand', 'tube_guitar_amplifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_gold', 'midnight_black', 'silver_jazz', 'antique_copper'], 'vintage_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.62, 0.90, 0.74);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const hasBellMic = options.hasBellMic !== undefined ? Boolean(options.hasBellMic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasStageStand, hasBellMic, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_gold: { brass: '#D9A73E', trim: '#E5BD60', bellInner: '#B88224', velvet: '#6E1E2B', stand: '#2B303A', wood: '#6E4726', glow: '#FF9E2C' },
        midnight_black: { brass: '#2A2F39', trim: '#D9A73E', bellInner: '#C99636', velvet: '#7D2234', stand: '#1F232B', wood: '#4A3120', glow: '#00E5FF' },
        silver_jazz: { brass: '#C7D1DC', trim: '#D8A84E', bellInner: '#D4A24C', velvet: '#244A8C', stand: '#2F3642', wood: '#7C5331', glow: '#FFB347' },
        antique_copper: { brass: '#B96B43', trim: '#D4A24C', bellInner: '#8F4C2B', velvet: '#274B3B', stand: '#2A2D33', wood: '#5D3B22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenDelta = bodyLength - 0.62;
    const rBow = (0.068 + lenDelta * 0.055) * S;
    const rTop = 0.0155 * S;
    const rBot = (0.036 + lenDelta * 0.022) * S;
    const rBellBase = rBot * 1.16;
    const rBellRim = (0.074 + lenDelta * 0.048) * S;
    const standLift = (hasStageStand ? 0.245 : 0.088) * S;
    const bowCenterY = standLift + rBow + rBot * 1.05;
    const bodyLen = bodyLength * S;
    const bodyTopY = bowCenterY + bodyLen * 0.66;
    const bellStemTopY = bowCenterY + bodyLen * 0.24;
    const bellFlareH = bodyLen * 0.27;
    const bellTiltX = 0.16;

    const L = strictLayout({
        S, bodyLen, standLift, rBow, rTop, rBot, rBellBase, rBellRim,
        bodyZ: -rBow,
        bellZ: rBow,
        bowCenterY,
        bodyTopY,
        bellStemTopY,
        bellFlareH,
        bellTiltX,
        bellCenterZ: rBow + 0.018 * S,
        tripodRadius: 0.215 * S,
        tripodHubY: 0.125 * S,
        plinthW: 0.28 * S,
        plinthH: 0.046 * S,
        plinthD: 0.30 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBrass = makeMat('mat_sax_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92,
        hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.14, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sax_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matBellInner = makeMat('mat_sax_bell_inner', 'metal_hardware', {
        color: pal.bellInner, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matPearl = makeMat('mat_sax_pearl', 'secondary_trim', {
        color: '#F6F0E4', roughness: 0.14, metalness: 0.10, clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matMouthpiece = makeMat('mat_sax_mouthpiece', 'secondary_trim', {
        color: '#1E2128', roughness: 0.15, metalness: 0.08
    });
    const matCork = makeMat('mat_sax_cork', 'wood_natural', {
        color: '#B88954', roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matReed = makeMat('mat_sax_reed', 'wood_natural', {
        color: '#DFC088', roughness: 0.72, metalness: 0.02
    });
    const matStand = makeMat('mat_sax_stand', 'primary_surface', {
        color: pal.stand, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.82
    });
    const matVelvet = makeMat('mat_sax_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_sax_rubber', 'secondary_trim', {
        color: '#23272F', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_sax_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matGlow = makeMat('mat_sax_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sax_brass) matByName.mat_sax_brass.color.set(p.brass);
        if (matByName.mat_sax_trim) matByName.mat_sax_trim.color.set(p.trim);
        if (matByName.mat_sax_bell_inner) matByName.mat_sax_bell_inner.color.set(p.bellInner);
        if (matByName.mat_sax_velvet) matByName.mat_sax_velvet.color.set(p.velvet);
        if (matByName.mat_sax_stand) matByName.mat_sax_stand.color.set(p.stand);
        if (matByName.mat_sax_wood) matByName.mat_sax_wood.color.set(p.wood);
        if (matByName.mat_sax_glow) {
            matByName.mat_sax_glow.color.set(g);
            setDayEmissive(matByName.mat_sax_glow, g, 0.25);
            setNightEmissive(matByName.mat_sax_glow, g, 1.55);
        }
    });

    // Helper: evaluate body tube radius at height y along main vertical body
    const evalBodyR = (y) => {
        const t = clamp((L.bodyTopY - y) / Math.max(0.05, L.bodyTopY - L.bowCenterY), 0, 1, 0.5);
        return L.rTop + (L.rBot - L.rTop) * t;
    };

    // 1. Primary Silhouette: Continuous Conical Body -> U-Bow -> Bell Stem
    const mainCurvePts = [
        [0, L.bodyTopY, L.bodyZ],
        [0, L.bowCenterY + L.bodyLen * 0.44, L.bodyZ],
        [0, L.bowCenterY + L.bodyLen * 0.22, L.bodyZ],
        [0, L.bowCenterY, L.bodyZ],
        [0, L.bowCenterY - L.rBow * 0.588, -L.rBow * 0.809],
        [0, L.bowCenterY - L.rBow, 0],
        [0, L.bowCenterY - L.rBow * 0.588, L.rBow * 0.809],
        [0, L.bowCenterY, L.bellZ],
        [0, L.bowCenterY + L.bodyLen * 0.12, L.bellZ + 0.008 * S],
        [0, L.bellStemTopY, L.bellCenterZ]
    ];
    const mainCurveRadii = [
        L.rTop,
        L.rTop + (L.rBot - L.rTop) * 0.33,
        L.rTop + (L.rBot - L.rTop) * 0.67,
        L.rBot,
        L.rBot * 1.04,
        L.rBot * 1.09,
        L.rBot * 1.13,
        L.rBellBase,
        L.rBellBase * 1.06,
        L.rBellBase * 1.14
    ];
    const bodyTubeGeo = makeTaperedTube(mainCurvePts, mainCurveRadii, lodSeg(26, 16), lodSeg(14, 10), { capEnds: true });
    const bodyMesh = markNamedPart(makeMesh('sax_body_tube', bodyTubeGeo, matBrass));
    animGroup.add(bodyMesh);

    // 2. Flared Trumpet Bell with Rolled Rim Bead & Inner Acoustic Lining
    const rBellIn = L.rBellBase * 1.12;
    const bellPairs = [
        [0, 0],
        [rBellIn, 0],
        [rBellIn * 1.08, L.bellFlareH * 0.24],
        [rBellIn * 1.24, L.bellFlareH * 0.52],
        [rBellIn * 1.48, L.bellFlareH * 0.74],
        [L.rBellRim * 0.94, L.bellFlareH * 0.90],
        [L.rBellRim, L.bellFlareH * 0.98],
        [L.rBellRim + 0.0065 * S, L.bellFlareH + 0.004 * S],
        [L.rBellRim + 0.0045 * S, L.bellFlareH + 0.011 * S],
        [L.rBellRim - 0.004 * S, L.bellFlareH + 0.010 * S],
        [L.rBellRim * 0.88, L.bellFlareH * 0.88],
        [rBellIn * 1.20, L.bellFlareH * 0.50],
        [rBellIn * 0.76, L.bellFlareH * 0.14],
        [0, L.bellFlareH * 0.10]
    ];
    const bellGeo = makeLatheProfile(bellPairs, lodSeg(20, 14));
    const bellMesh = markNamedPart(makeMesh('sax_flared_bell', bellGeo, matBrass));
    bellMesh.position.set(0, L.bellStemTopY - 0.016 * S, L.bellCenterZ - 0.002 * S);
    bellMesh.rotation.x = L.bellTiltX;
    animGroup.add(bellMesh);

    const innerThroatPairs = [
        [0, L.bellFlareH * 0.16],
        [rBellIn * 0.70, L.bellFlareH * 0.18],
        [rBellIn * 1.12, L.bellFlareH * 0.52],
        [L.rBellRim * 0.81, L.bellFlareH * 0.86],
        [L.rBellRim * 0.76, L.bellFlareH * 0.86],
        [rBellIn * 1.05, L.bellFlareH * 0.52],
        [0, L.bellFlareH * 0.17]
    ];
    const innerThroat = makeMesh('sax_bell_inner_throat', makeLatheProfile(innerThroatPairs, lodSeg(16, 10)), matBellInner, false);
    innerThroat.position.copy(bellMesh.position);
    innerThroat.rotation.copy(bellMesh.rotation);
    animGroup.add(innerThroat);

    // Engraved Bell Emblem Decal on front +Z face
    const bellEmblemMat = makeCanvasDecal('mat_sax_bell_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JAZZ', cx, cy - 16, w * 0.68);
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('SERIES', cx, cy + 20, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('sax_bell_engraving', bellMesh, bellEmblemMat, [L.rBellRim * 0.88, L.rBellRim * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.015 * S], conformToSurface: 'auto'
    });

    // 3. Structural Ferrules, Bow Spine Guard & Bell-to-Body Brace Ring
    const ferruleBody = makeMesh('sax_bow_ferrule_body', makeLatheProfile([
        [0, -0.012 * S], [L.rBot * 1.12, -0.012 * S], [L.rBot * 1.16, 0], [L.rBot * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 14), matTrim);
    ferruleBody.position.set(0, L.bowCenterY, L.bodyZ);
    const ferruleBell = makeMesh('sax_bow_ferrule_bell', makeLatheProfile([
        [0, -0.012 * S], [L.rBellBase * 1.12, -0.012 * S], [L.rBellBase * 1.16, 0], [L.rBellBase * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 14), matTrim);
    ferruleBell.position.set(0, L.bowCenterY, L.bellZ);
    animGroup.add(ferruleBody, ferruleBell);

    const bowGuardPts = [
        [0, L.bowCenterY - L.rBow * 0.56, -L.rBow * 0.85],
        [0, L.bowCenterY - L.rBow - L.rBot * 0.72, -L.rBow * 0.36],
        [0, L.bowCenterY - L.rBow - L.rBot * 0.84, 0],
        [0, L.bowCenterY - L.rBow - L.rBot * 0.72, L.rBow * 0.36],
        [0, L.bowCenterY - L.rBow * 0.56, L.rBow * 0.85]
    ];
    const bowGuard = makeMesh('sax_bow_spine_guard', makeTaperedTube(bowGuardPts, 0.010 * S, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }), matTrim);
    animGroup.add(bowGuard);

    const braceY = L.bowCenterY + L.bodyLen * 0.21;
    const braceRing = markNamedPart(makeMesh('sax_bell_body_brace_ring', new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 16), matTrim));
    braceRing.position.set(0, braceY, 0.006 * S);
    braceRing.rotation.y = Math.PI * 0.5;
    animGroup.add(braceRing);
    makeStrutBetween('sax_brace_strut_body', [0, braceY, L.bodyZ + 0.01 * S], [0, braceY, -0.016 * S], 0.0055 * S, matTrim, { parent: animGroup });
    makeStrutBetween('sax_brace_strut_bell', [0, braceY, 0.028 * S], [0, braceY, L.bellZ + 0.002 * S], 0.0055 * S, matTrim, { parent: animGroup });

    // 4. S-Neck (Crook), Receiver Collar, Octave Bridge, Cork, Mouthpiece, Ligature & Reed
    const neckReceiver = markNamedPart(makeMesh('sax_neck_receiver', makeLatheProfile([
        [0, -0.012 * S], [L.rTop * 1.24, -0.012 * S], [L.rTop * 1.32, 0.004 * S], [L.rTop * 1.22, 0.024 * S], [0, 0.024 * S]
    ], 12), matTrim));
    neckReceiver.position.set(0, L.bodyTopY, L.bodyZ);
    const neckScrew = makeMesh('sax_neck_clamp_screw', makeLatheProfile([
        [0, 0], [0.004 * S, 0], [0.004 * S, 0.012 * S], [0.009 * S, 0.014 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
    ], 8), matTrim);
    neckScrew.position.set(L.rTop * 1.15, L.bodyTopY + 0.006 * S, L.bodyZ);
    neckScrew.rotation.z = -Math.PI * 0.5;
    animGroup.add(neckReceiver, neckScrew);

    const neckPts = [
        [0, L.bodyTopY - 0.006 * S, L.bodyZ],
        [0, L.bodyTopY + 0.052 * S, L.bodyZ - 0.008 * S],
        [0, L.bodyTopY + 0.092 * S, L.bodyZ - 0.044 * S],
        [0, L.bodyTopY + 0.096 * S, L.bodyZ - 0.096 * S],
        [0, L.bodyTopY + 0.074 * S, L.bodyZ - 0.148 * S]
    ];
    const neckRadii = [L.rTop * 0.94, L.rTop * 0.86, L.rTop * 0.78, L.rTop * 0.68, 0.0092 * S];
    const neckMesh = markNamedPart(makeMesh('sax_s_neck', makeTaperedTube(neckPts, neckRadii, lodSeg(16, 10), lodSeg(10, 8), { capEnds: true }), matBrass));
    animGroup.add(neckMesh);

    const octaveBridgePts = [
        [0, L.bodyTopY + 0.032 * S, L.bodyZ + 0.010 * S],
        [0, L.bodyTopY + 0.106 * S, L.bodyZ - 0.018 * S],
        [0, L.bodyTopY + 0.114 * S, L.bodyZ - 0.068 * S]
    ];
    const octaveBridge = makeMesh('sax_neck_octave_bridge', makeTaperedTube(octaveBridgePts, 0.0038 * S, 10, 6, { capEnds: true }), matTrim);
    const octavePad = makeMesh('sax_neck_octave_pad', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.006 * S, 8), matTrim);
    octavePad.position.set(0, L.bodyTopY + 0.106 * S, L.bodyZ - 0.070 * S);
    animGroup.add(octaveBridge, octavePad);

    // Mouthpiece assembly aligned along neck tip exit vector
    const mpDir = new THREE.Vector3(0, -0.022, -0.052).normalize();
    const mpOrigin = new THREE.Vector3(0, L.bodyTopY + 0.074 * S, L.bodyZ - 0.148 * S);
    const mpGroup = new THREE.Group();
    mpGroup.name = 'sax_mouthpiece_assembly';
    mpGroup.position.copy(mpOrigin);
    mpGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mpDir);
    animGroup.add(mpGroup);

    const corkMesh = makeMesh('sax_neck_cork', makeLatheProfile([
        [0, -0.008 * S], [0.0108 * S, -0.008 * S], [0.0105 * S, 0.024 * S], [0, 0.024 * S]
    ], 10), matCork);
    const mpBody = markNamedPart(makeMesh('sax_mouthpiece', makeLatheProfile([
        [0, 0.012 * S], [0.0126 * S, 0.012 * S], [0.0122 * S, 0.048 * S],
        [0.0096 * S, 0.068 * S], [0.0064 * S, 0.086 * S], [0, 0.088 * S]
    ], 12, [1.0, 1.0, 0.82]), matMouthpiece));
    const ligature1 = makeMesh('sax_ligature_band_a', new THREE.TorusGeometry(0.0126 * S, 0.0024 * S, 6, 12), matTrim);
    ligature1.rotation.x = Math.PI * 0.5;
    ligature1.position.set(0, 0.030 * S, 0);
    const ligature2 = makeMesh('sax_ligature_band_b', new THREE.TorusGeometry(0.0122 * S, 0.0024 * S, 6, 12), matTrim);
    ligature2.rotation.x = Math.PI * 0.5;
    ligature2.position.set(0, 0.044 * S, 0);
    const reedMesh = makeMesh('sax_cane_reed', makeRoundedBox(0.013 * S, 0.056 * S, 0.003 * S, 0.0012 * S, 1, 2.5), matReed);
    reedMesh.position.set(0, 0.054 * S, -0.010 * S);
    reedMesh.rotation.x = 0.09;
    mpGroup.add(corkMesh, mpBody, ligature1, ligature2, reedMesh);

    // 5. Iconic Pearl Keywork Stack, Side Rods, Palm Keys, Trill Keys & Bell Key Guards
    const chimneyGeo = new THREE.CylinderGeometry(0.0115 * S, 0.0125 * S, 0.016 * S, 8);
    const keyCupGeo = makeLatheProfile([
        [0, 0], [0.0135 * S, 0], [0.0145 * S, 0.004 * S], [0.0120 * S, 0.007 * S], [0, 0.007 * S]
    ], 10);
    const pearlGeo = makeLatheProfile([
        [0, 0], [0.0098 * S, 0], [0.0095 * S, 0.0035 * S], [0.006 * S, 0.0062 * S], [0, 0.007 * S]
    ], 10);

    const keyFracs = [0.16, 0.27, 0.38, 0.54, 0.66, 0.78];
    for (const [idx, frac] of keyFracs.entries()) {
        const ky = L.bowCenterY + L.bodyLen * 0.66 * frac;
        const rAt = evalBodyR(ky);
        const az = idx < 3 ? 0.36 : 0.24;
        const kx = Math.sin(az) * (rAt + 0.004 * S);
        const kz = L.bodyZ + Math.cos(az) * (rAt + 0.004 * S);
        const keyGroup = new THREE.Group();
        keyGroup.position.set(kx, ky, kz);
        keyGroup.rotation.set(Math.PI * 0.5, 0, -az);
        const ch = makeMesh(`sax_key_chimney_${idx + 1}`, chimneyGeo, matBrass);
        ch.position.y = -0.004 * S;
        const cup = makeMesh(`sax_key_cup_${idx + 1}`, keyCupGeo, matTrim);
        cup.position.y = 0.004 * S;
        const prl = makeMesh(`sax_key_pearl_${idx + 1}`, pearlGeo, matPearl);
        prl.position.y = 0.010 * S;
        keyGroup.add(ch, cup, prl);
        animGroup.add(keyGroup);
    }
    chimneyGeo.dispose(); keyCupGeo.dispose(); pearlGeo.dispose();

    // Left & Right Longitudinal Key Axles + Support Pillars
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const yLo = L.bowCenterY + L.bodyLen * 0.08;
        const yHi = L.bodyTopY - 0.03 * S;
        const xLo = sgn * (evalBodyR(yLo) + 0.015 * S);
        const xHi = sgn * (evalBodyR(yHi) + 0.014 * S);
        makeStrutBetween(`sax_key_rod_${tag}`, [xLo, yLo, L.bodyZ + 0.006 * S], [xHi, yHi, L.bodyZ + 0.006 * S], 0.0032 * S, matTrim, { parent: animGroup });
        for (const [pIdx, pFrac] of [0.05, 0.50, 0.95].entries()) {
            const py = yLo + (yHi - yLo) * pFrac;
            const pxOuter = xLo + (xHi - xLo) * pFrac;
            const pxInner = sgn * (evalBodyR(py) * 0.72);
            makeStrutBetween(`sax_rod_post_${tag}_${pIdx + 1}`, [pxInner, py, L.bodyZ + 0.006 * S], [pxOuter, py, L.bodyZ + 0.006 * S], 0.003 * S, matTrim, { parent: animGroup });
        }
    }

    // Left-Hand Palm Keys (+X upper) & Right-Hand Side Trill Keys (-X mid)
    const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    for (const [i, frac] of [0.70, 0.80, 0.89].entries()) {
        const py = L.bowCenterY + L.bodyLen * 0.66 * frac;
        const px = evalBodyR(py) + 0.018 * S;
        const pk = makeMesh(`sax_palm_key_${i + 1}`, palmGeo, matTrim);
        pk.position.set(px, py, L.bodyZ + 0.010 * S);
        pk.rotation.set(0.18, 0.25, -0.32);
        animGroup.add(pk);
    }
    for (const [i, frac] of [0.36, 0.46, 0.56].entries()) {
        const ty = L.bowCenterY + L.bodyLen * 0.66 * frac;
        const tx = -(evalBodyR(ty) + 0.018 * S);
        const tk = makeMesh(`sax_side_trill_key_${i + 1}`, palmGeo, matTrim);
        tk.position.set(tx, ty, L.bodyZ + 0.008 * S);
        tk.rotation.set(-0.12, -0.20, 0.28);
        animGroup.add(tk);
    }
    palmGeo.dispose();

    // Left-Hand Pinky Spatula Table Cluster (+X lower-mid)
    const pinkyY = L.bowCenterY + L.bodyLen * 0.26;
    const pinkyCluster = markNamedPart(makeMesh('sax_pinky_table_cluster', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.032 * S, 0.005 * S, 2, 2.5)), matTrim));
    pinkyCluster.position.set(evalBodyR(pinkyY) + 0.016 * S, pinkyY, L.bodyZ - 0.006 * S);
    pinkyCluster.rotation.y = 0.28;
    animGroup.add(pinkyCluster);

    // Bell Low-Note Key Pads + Arched Brass Wire Key Guards
    for (const [idx, yOff] of [0.06, 0.16].entries()) {
        const gy = L.bowCenterY + L.bodyLen * yOff;
        const gz = L.bellZ + 0.006 * S;
        const pad = makeMesh(`sax_bell_key_pad_${idx + 1}`, new THREE.CylinderGeometry(0.022 * S, 0.023 * S, 0.012 * S, 10), matTrim);
        pad.position.set(L.rBellBase * 0.96, gy, gz);
        pad.rotation.z = -Math.PI * 0.5;
        const guardPts = [
            [L.rBellBase * 0.72, gy - 0.034 * S, gz - 0.004 * S],
            [L.rBellBase * 1.42, gy - 0.020 * S, gz + 0.008 * S],
            [L.rBellBase * 1.48, gy, gz + 0.010 * S],
            [L.rBellBase * 1.42, gy + 0.020 * S, gz + 0.008 * S],
            [L.rBellBase * 0.72, gy + 0.034 * S, gz - 0.004 * S]
        ];
        const guard = makeMesh(`sax_bell_key_guard_${idx + 1}`, makeTaperedTube(guardPts, 0.0042 * S, 12, 6, { capEnds: true }), matTrim);
        animGroup.add(pad, guard);
    }

    // Back-3/4 Polish: Rear Thumb Hook, Left Thumb Rest + Octave Lever & Neck Strap Ring
    const thumbHookY = L.bowCenterY + L.bodyLen * 0.20;
    const rHook = evalBodyR(thumbHookY);
    const thumbHookPts = [
        [0, thumbHookY + 0.014 * S, L.bodyZ - rHook * 0.75],
        [0, thumbHookY + 0.010 * S, L.bodyZ - rHook - 0.024 * S],
        [0, thumbHookY - 0.008 * S, L.bodyZ - rHook - 0.026 * S],
        [0, thumbHookY - 0.014 * S, L.bodyZ - rHook - 0.010 * S]
    ];
    const thumbHook = markNamedPart(makeMesh('sax_rear_thumb_hook', makeTaperedTube(thumbHookPts, 0.0048 * S, 10, 6, { capEnds: true }), matTrim));
    const strapRingY = L.bowCenterY + L.bodyLen * 0.34;
    const strapRing = makeMesh('sax_rear_strap_ring', new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 6, 12), matTrim);
    strapRing.position.set(0, strapRingY, L.bodyZ - evalBodyR(strapRingY) - 0.008 * S);
    strapRing.rotation.y = Math.PI * 0.5;
    const leftThumbY = L.bowCenterY + L.bodyLen * 0.50;
    const leftThumbRest = makeMesh('sax_rear_thumb_rest', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.008 * S, 10), matPearl);
    leftThumbRest.position.set(0, leftThumbY, L.bodyZ - evalBodyR(leftThumbY) - 0.005 * S);
    leftThumbRest.rotation.x = Math.PI * 0.5;
    const octaveLever = makeMesh('sax_rear_octave_lever', makeRoundedBox(0.010 * S, 0.044 * S, 0.007 * S, 0.003 * S, 1, 2.5), matTrim);
    octaveLever.position.set(0.004 * S, leftThumbY + 0.028 * S, L.bodyZ - evalBodyR(leftThumbY + 0.025 * S) - 0.012 * S);
    octaveLever.rotation.x = 0.14;
    animGroup.add(thumbHook, strapRing, leftThumbRest, octaveLever);

    // 6. Stage Floor Support: Tripod Folding Stand (hasStageStand=true) OR Studio Velvet Plinth (false)
    if (hasStageStand) {
        const colTopY = L.bowCenterY + L.bodyLen * 0.19;
        const standCol = markNamedPart(makeMesh('stand_center_column', makeLatheProfile([
            [0, 0.045 * S], [0.014 * S, 0.045 * S], [0.014 * S, L.tripodHubY + 0.02 * S],
            [0.022 * S, L.tripodHubY + 0.02 * S], [0.022 * S, L.tripodHubY + 0.05 * S],
            [0.012 * S, L.tripodHubY + 0.055 * S], [0.011 * S, colTopY], [0, colTopY]
        ], 12), matStand));
        standCol.position.set(0, 0, L.bodyZ - 0.058 * S);
        animGroup.add(standCol);

        const standColZ = L.bodyZ - 0.058 * S;
        const hubGlowRing = makeMesh('stand_hub_led_ring', new THREE.TorusGeometry(0.0225 * S, 0.003 * S, 6, 16), matGlow, false);
        hubGlowRing.position.set(0, L.tripodHubY + 0.035 * S, standColZ);
        hubGlowRing.rotation.x = Math.PI * 0.5;
        animGroup.add(hubGlowRing);

        const footGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.016 * S, 0.016 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const legAngles = [Math.PI * 0.22, -Math.PI * 0.22, Math.PI];
        for (const [i, ang] of legAngles.entries()) {
            const fx = Math.sin(ang) * L.tripodRadius;
            const fz = standColZ + Math.cos(ang) * L.tripodRadius;
            makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, L.tripodHubY + 0.025 * S, standColZ], [fx, 0.014 * S, fz], 0.009 * S, matStand, { parent: animGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_tripod_brace_${i + 1}`, [0, 0.058 * S, standColZ], [fx * 0.56, 0.068 * S, standColZ + Math.cos(ang) * L.tripodRadius * 0.56], 0.006 * S, matStand, { parent: animGroup, embed: 0.010 * S });
            const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
        footGeo.dispose();

        // Velvet-padded lower bow cradle & upper backrest yoke
        const cradleY = L.bowCenterY - L.rBow - L.rBot * 1.02;
        makeStrutBetween('stand_bow_arm', [0, cradleY - 0.028 * S, standColZ], [0, cradleY - 0.012 * S, 0.012 * S], 0.009 * S, matStand, { parent: animGroup, embed: 0.012 * S });
        const lowerYokePts = [
            [-0.042 * S, cradleY + 0.032 * S, 0.004 * S],
            [-0.032 * S, cradleY - 0.008 * S, 0.004 * S],
            [0, cradleY - 0.014 * S, 0.004 * S],
            [0.032 * S, cradleY - 0.008 * S, 0.004 * S],
            [0.042 * S, cradleY + 0.032 * S, 0.004 * S]
        ];
        const lowerYoke = markNamedPart(makeMesh('stand_velvet_bow_yoke', makeTaperedTube(lowerYokePts, 0.0135 * S, 12, 8, { capEnds: true }), matVelvet));
        animGroup.add(lowerYoke);

        const upperYokeY = colTopY - 0.01 * S;
        makeStrutBetween('stand_upper_arm', [0, upperYokeY, standColZ], [0, upperYokeY, L.bodyZ - L.rBot * 0.95], 0.0085 * S, matStand, { parent: animGroup, embed: 0.010 * S });
        const upperYokePts = [
            [-0.046 * S, upperYokeY, L.bodyZ + 0.026 * S],
            [-0.040 * S, upperYokeY, L.bodyZ - 0.036 * S],
            [0, upperYokeY, L.bodyZ - 0.046 * S],
            [0.040 * S, upperYokeY, L.bodyZ - 0.036 * S],
            [0.046 * S, upperYokeY, L.bodyZ + 0.026 * S]
        ];
        const upperYoke = markNamedPart(makeMesh('stand_velvet_upper_yoke', makeTaperedTube(upperYokePts, 0.012 * S, 12, 8, { capEnds: true }), matVelvet));
        animGroup.add(upperYoke);
    } else {
        // Compact Studio Mahogany & Velvet Cradle Plinth
        const plinth = markNamedPart(makeMesh('studio_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smoothness)), matWood));
        plinth.position.set(0, L.plinthH * 0.5 + 0.008 * S, 0);
        animGroup.add(plinth);

        const padGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTrim);
                pad.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.38));
                animGroup.add(pad);
            }
        }
        padGeo.dispose();

        const velvetTop = makeMesh('studio_plinth_velvet', makeRoundedBox(L.plinthW - 0.032 * S, 0.014 * S, L.plinthD - 0.032 * S, 0.006 * S, 2, 2.4), matVelvet);
        velvetTop.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(velvetTop);

        const cradleY = L.bowCenterY - L.rBow - L.rBot * 1.02;
        makeStrutBetween('plinth_cradle_post', [0, L.plinthH + 0.008 * S, 0], [0, cradleY - 0.008 * S, 0], 0.012 * S, matTrim, { parent: animGroup, embed: 0.010 * S });
        const cradlePts = [
            [-0.044 * S, cradleY + 0.030 * S, 0],
            [-0.034 * S, cradleY - 0.006 * S, 0],
            [0, cradleY - 0.012 * S, 0],
            [0.034 * S, cradleY - 0.006 * S, 0],
            [0.044 * S, cradleY + 0.030 * S, 0]
        ];
        const cradle = markNamedPart(makeMesh('plinth_velvet_cradle', makeTaperedTube(cradlePts, 0.013 * S, 12, 8, { capEnds: true }), matVelvet));
        animGroup.add(cradle);

        const plaqueFrame = makeMesh('plinth_brass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.024 * S, 0.008 * S, 0.0025 * S, 1, 2.5)), matTrim);
        mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [0, 0, 0], animGroup);
        const plaqueDecal = makeCanvasDecal('mat_plinth_plaque_text', (ctx, w, h) => {
            ctx.fillStyle = '#3B2814';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#F2CE74';
            ctx.lineWidth = 6;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = '#FFF0C2';
            ctx.font = 'bold 40px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('JAZZ STUDIO', w * 0.5, h * 0.52, w * 0.84);
        }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.45 });
        mountSurfaceDecal('plinth_plaque_label', plaqueFrame, plaqueDecal, [0.108 * S, 0.018 * S], { face: '+z', surfaceOffset: 0.003 * S });
    }

    // 7. Optional Clip-On Stage Gooseneck Bell Microphone + Wireless Pack (hasBellMic)
    if (hasBellMic) {
        const rimWorldY = bellMesh.position.y + Math.cos(L.bellTiltX) * L.bellFlareH;
        const rimWorldZ = bellMesh.position.z + Math.sin(L.bellTiltX) * L.bellFlareH;
        const clampX = -L.rBellRim * 0.96;
        const clampY = rimWorldY - 0.006 * S;
        const clampZ = rimWorldZ + 0.004 * S;

        const micClamp = markNamedPart(makeMesh('bell_mic_clamp', makeRoundedBox(0.024 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber));
        micClamp.position.set(clampX, clampY, clampZ);
        animGroup.add(micClamp);

        const goosePts = [
            [clampX, clampY + 0.008 * S, clampZ],
            [clampX - 0.018 * S, clampY + 0.056 * S, clampZ + 0.006 * S],
            [clampX * 0.45, clampY + 0.088 * S, clampZ + 0.010 * S],
            [-0.008 * S, clampY + 0.068 * S, rimWorldZ + 0.004 * S]
        ];
        const gooseneck = markNamedPart(makeMesh('bell_mic_gooseneck', makeTaperedTube(goosePts, 0.0042 * S, 12, 8, { capEnds: true }), matStand));
        animGroup.add(gooseneck);

        const micTip = goosePts[goosePts.length - 1];
        const micCapsule = makeMesh('bell_mic_capsule', makeLatheProfile([
            [0, -0.014 * S], [0.008 * S, -0.014 * S], [0.009 * S, 0.010 * S], [0, 0.010 * S]
        ], 10), matStand);
        micCapsule.position.set(micTip[0], micTip[1] - 0.006 * S, micTip[2]);
        micCapsule.rotation.set(0.28, 0, -0.22);
        const micWindscreen = makeMesh('bell_mic_windscreen', makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matRubber);
        micWindscreen.position.set(micTip[0] + 0.004 * S, micTip[1] - 0.020 * S, micTip[2] - 0.004 * S);
        const micLed = makeMesh('bell_mic_led_ring', new THREE.TorusGeometry(0.0088 * S, 0.0022 * S, 6, 12), matGlow, false);
        micLed.position.set(micTip[0], micTip[1] - 0.002 * S, micTip[2]);
        micLed.rotation.x = Math.PI * 0.5 + 0.28;
        animGroup.add(micCapsule, micWindscreen, micLed);

        // Wireless receiver pack mounted cleanly to the bell-to-body brace flank + braided cable
        const packPos = [-0.036 * S, braceY - 0.012 * S, 0.004 * S];
        const packMesh = markNamedPart(makeMesh('bell_mic_wireless_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.036 * S, 0.005 * S, 2, 2.5)), matStand));
        packMesh.position.set(packPos[0], packPos[1], packPos[2]);
        animGroup.add(packMesh);
        makeStrutBetween('bell_mic_pack_clip', [0, braceY, 0.006 * S], [packPos[0] + 0.006 * S, packPos[1] + 0.006 * S, packPos[2]], 0.004 * S, matTrim, { parent: animGroup });

        const oledMat = makeCanvasDecal('mat_mic_pack_oled', (ctx, w, h) => {
            ctx.fillStyle = '#0D141F';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#00E5FF';
            ctx.font = 'bold 34px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CH 04', w * 0.5, h * 0.36, w * 0.86);
            ctx.fillStyle = '#FF9E2C';
            ctx.font = 'bold 24px monospace';
            ctx.fillText('518.2 MHz', w * 0.5, h * 0.72, w * 0.86);
        }, {
            width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.1,
            dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
            nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('bell_mic_oled_screen', packMesh, oledMat, [0.028 * S, 0.022 * S], { face: '-x', surfaceOffset: 0.003 * S });

        const cablePts = [
            [clampX, clampY - 0.012 * S, clampZ],
            [clampX - 0.010 * S, (clampY + packPos[1]) * 0.5, (clampZ + packPos[2]) * 0.5 + 0.012 * S],
            [packPos[0], packPos[1] + 0.020 * S, packPos[2]]
        ];
        const micCable = makeMesh('bell_mic_cable', makeTaperedTube(cablePts, 0.0026 * S, 10, 6, { capEnds: true }), matRubber);
        animGroup.add(micCable);
    }

    // 8. Sockets & Analytical Physics Collider
    const bellMouthY = bellMesh.position.y + Math.cos(L.bellTiltX) * L.bellFlareH;
    const bellMouthZ = bellMesh.position.z + Math.sin(L.bellTiltX) * L.bellFlareH;
    addSocket('bell_muzzle', animGroup, [0, bellMouthY, bellMouthZ], [L.bellTiltX, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('mouthpiece_anchor', animGroup, [0, L.bodyTopY + 0.044 * S, L.bodyZ - 0.220 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('tabletop_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_sax_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}