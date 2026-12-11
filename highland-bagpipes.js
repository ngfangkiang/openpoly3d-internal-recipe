// Asset: highland_bagpipes | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Great Highland Bagpipes with tartan-covered swan-neck bag, turned blackwood drones,
// chanter, blowpipe, silk drone cords/tassels, skinned clan ribbon, and concert stage stand.

export const meta = {
    id: 'highland_bagpipes',
    name: 'Highland Bagpipes',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'cultural_prop'],
    sceneTags: ['bagpipes', 'music', 'instrument', 'stage', 'scottish', 'woodwind', 'vinyl_chibi'],
    region: ['scotland', 'europe'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_stewart', options: ['royal_stewart', 'black_watch', 'gilded_parade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        droneLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasDroneCords: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Stewart Stage Hero', values: { colorway: 'royal_stewart', accentColor: '', droneLength: 1.0, hasDroneCords: true, hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Black Watch Pipes', values: { colorway: 'black_watch', accentColor: '', droneLength: 0.85, hasDroneCords: false, hasStageStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Parade', values: { colorway: 'gilded_parade', accentColor: '', droneLength: 1.20, hasDroneCords: true, hasStageStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Stage Spotlight', values: { colorway: 'royal_stewart', accentColor: '#FF9E2C', droneLength: 1.05, hasDroneCords: true, hasStageStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Highland Pipes', values: { colorway: 'black_watch', accentColor: '#5CE1E6', droneLength: 1.0, hasDroneCords: true, hasStageStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scottish_snare_drum', 'concert_harp_stand', 'stage_microphone_rig', 'acoustic_cello_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeBonePivot,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        mountOnBounds, makeSkinnedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_stewart', 'black_watch', 'gilded_parade'], 'royal_stewart');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const droneLength = clamp(options.droneLength, 0.80, 1.25, 1.0);
    const hasDroneCords = options.hasDroneCords !== undefined ? Boolean(options.hasDroneCords) : true;
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, droneLength, hasDroneCords, hasStageStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_stewart: {
            bag: '#A82432', bagStripe: '#1D4D32', bagCheck: '#E0B24C',
            pipeWood: '#231F1E', metal: '#D4A24C', ivory: '#F2E8D5',
            cord: '#C93B4B', standWood: '#6E4726', velvet: '#5E1922', glow: '#FF9E2C'
        },
        black_watch: {
            bag: '#1E4238', bagStripe: '#1A2B4C', bagCheck: '#121820',
            pipeWood: '#3D2118', metal: '#C4CFD8', ivory: '#EDE5D4',
            cord: '#2B6E58', standWood: '#4B321E', velvet: '#152B25', glow: '#5CE1E6'
        },
        gilded_parade: {
            bag: '#224B8E', bagStripe: '#182C54', bagCheck: '#E5BC54',
            pipeWood: '#1D1E22', metal: '#DFB048', ivory: '#F7F0DF',
            cord: '#D4A24C', standWood: '#5C2E20', velvet: '#1A2F5C', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_stewart;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        droneLength,
        bagCenterX: 0,
        bagCenterY: hasStageStand ? 0.54 * S : 0.36 * S,
        bagCenterZ: 0,
        bagHalfLen: 0.25 * S,
        rBagY: 0.132 * S,
        rBagZ: 0.104 * S,
        rStock: 0.0185 * S,
        rDroneBase: 0.0145 * S,
        rChanterBase: 0.0135 * S,
        rBlowBase: 0.0125 * S,
        bassLen: 0.66 * S * droneLength,
        tenor1Len: 0.48 * S * droneLength,
        tenor2Len: 0.45 * S * droneLength,
        blowLen: 0.28 * S,
        chanterLen: 0.36 * S,
        plinthW: 0.42 * S,
        plinthH: 0.072 * S,
        plinthD: 0.34 * S,
        standPostR: 0.016 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBag = makeMat('mat_bag_cloth', 'cloth_accent', {
        color: pal.bag, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matPipeWood = makeMat('mat_wood_pipe', 'wood_natural', {
        color: pal.pipeWood, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_metal_ferrule', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matIvory = makeMat('mat_ivory_mount', 'secondary_trim', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
    });
    const matCord = makeMat('mat_cord_silk', 'cloth_accent', {
        color: pal.cord, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matBoreDark = makeMat('mat_bore_dark', 'primary_surface', {
        color: '#111215', roughness: 0.92, metalness: 0.02
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tartan_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bag;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bagStripe;
        for (let i = 0; i < 4; i++) {
            const p = (i + 0.5) * (w / 4);
            ctx.fillRect(p - w * 0.055, 0, w * 0.11, h);
            ctx.fillRect(0, p - h * 0.055, w, h * 0.11);
        }
        ctx.strokeStyle = pal.bagCheck;
        ctx.lineWidth = w * 0.02;
        for (let i = 0; i < 4; i++) {
            const p = (i + 0.5) * (w / 4);
            ctx.beginPath();
            ctx.moveTo(p, 0); ctx.lineTo(p, h);
            ctx.moveTo(0, p); ctx.lineTo(w, p);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.ivory;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.58, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.60, h * 0.56);
        ctx.lineTo(w * 0.65, h * 0.76);
        ctx.lineTo(w * 0.5, h * 0.64);
        ctx.lineTo(w * 0.35, h * 0.76);
        ctx.lineTo(w * 0.40, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.44);
        ctx.lineTo(w * 0.42, h * 0.44);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    const matPlaqueDecal = makeCanvasDecal('mat_stage_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 44px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGHLAND BAGPIPES', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = pal.ivory;
        ctx.font = '600 24px sans-serif';
        ctx.fillText('GREAT PIPE · CONCERT EDITION', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, transparent: false, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_stewart;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bag_cloth) matByName.mat_bag_cloth.color.set(p.bag);
        if (matByName.mat_wood_pipe) matByName.mat_wood_pipe.color.set(p.pipeWood);
        if (matByName.mat_metal_ferrule) matByName.mat_metal_ferrule.color.set(p.metal);
        if (matByName.mat_ivory_mount) matByName.mat_ivory_mount.color.set(p.ivory);
        if (matByName.mat_cord_silk) matByName.mat_cord_silk.color.set(p.cord);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    const evalPipePoint = (origin, rotXYZ, yDist) => {
        const v = new THREE.Vector3(0, yDist, 0);
        v.applyEuler(new THREE.Euler(rotXYZ[0], rotXYZ[1], rotXYZ[2], 'XYZ'));
        return [origin[0] + v.x, origin[1] + v.y, origin[2] + v.z];
    };

    const bagGrp = makeGroup('bagpipes_instrument_group');
    animGroup.add(bagGrp);

    const bagPath = [
        [-0.245 * S, L.bagCenterY - 0.015 * S, 0],
        [-0.175 * S, L.bagCenterY - 0.032 * S, 0],
        [-0.045 * S, L.bagCenterY - 0.036 * S, 0],
        [0.085 * S, L.bagCenterY - 0.016 * S, 0.004 * S],
        [0.185 * S, L.bagCenterY + 0.008 * S, 0.008 * S],
        [0.240 * S, L.bagCenterY + 0.012 * S, 0.010 * S]
    ];
    const bagStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.014 * S },
        { t: 0.16, profile: 'circle', scaleX: 0.112 * S, scaleY: 0.090 * S },
        { t: 0.42, profile: 'circle', scaleX: L.rBagY, scaleY: L.rBagZ },
        { t: 0.70, profile: 'circle', scaleX: 0.096 * S, scaleY: 0.078 * S },
        { t: 0.88, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.044 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.018 * S }
    ];
    const bagGeo = makeLoftSurface(bagPath, bagStations, {
        tubularSeg: 20, radialSeg: 16, smoothStep: true, smoothCapNormals: true,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    });
    const bagMesh = markNamedPart(makeMesh('bag_tartan_body', bagGeo, matBag));
    bagGrp.add(bagMesh);

    const pipingPts = [
        [-0.228 * S, L.bagCenterY - 0.048 * S, 0],
        [-0.160 * S, L.bagCenterY - 0.136 * S, 0],
        [-0.045 * S, L.bagCenterY - 0.164 * S, 0],
        [0.082 * S, L.bagCenterY - 0.106 * S, 0.004 * S],
        [0.175 * S, L.bagCenterY - 0.038 * S, 0.008 * S],
        [0.224 * S, L.bagCenterY - 0.008 * S, 0.010 * S]
    ];
    const bagPiping = markNamedPart(makeMesh('bag_gold_piping', makeTaperedTube(pipingPts, 0.0085 * S, 16, 8), matMetal));
    bagGrp.add(bagPiping);

    const tartanBandPts = [
        [-0.055 * S, L.bagCenterY + 0.088 * S, 0.018 * S],
        [-0.055 * S, L.bagCenterY + 0.010 * S, 0.102 * S],
        [-0.055 * S, L.bagCenterY - 0.112 * S, 0.078 * S],
        [-0.055 * S, L.bagCenterY - 0.164 * S, 0.000 * S],
        [-0.055 * S, L.bagCenterY - 0.112 * S, -0.078 * S],
        [-0.055 * S, L.bagCenterY + 0.010 * S, -0.102 * S],
        [-0.055 * S, L.bagCenterY + 0.088 * S, -0.018 * S]
    ];
    const bagStrapBand = makeMesh('bag_tartan_trim_band', makeTaperedTube(tartanBandPts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 2.0 }), matVelvet);
    bagGrp.add(bagStrapBand);

    const crestGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const crestDisc = markNamedPart(makeMesh('bag_clan_crest_badge', crestGeo, matMetal));
    crestDisc.rotation.x = Math.PI * 0.5;
    crestDisc.position.set(-0.045 * S, L.bagCenterY - 0.025 * S, L.rBagZ - 0.004 * S);
    bagGrp.add(crestDisc);
    mountSurfaceDecal('bag_clan_crest_face', crestDisc, matCrestDecal, [0.076 * S, 0.076 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
    });
    crestGeo.dispose();

    const backZipFlap = markNamedPart(makeMesh('bag_rear_service_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.4)), matVelvet));
    backZipFlap.position.set(-0.045 * S, L.bagCenterY - 0.030 * S, -L.rBagZ + 0.002 * S);
    const backZipPull = makeMesh('bag_rear_zip_clasp', makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5), matMetal);
    backZipPull.position.set(0.038 * S, L.bagCenterY - 0.030 * S, -L.rBagZ - 0.008 * S);
    bagGrp.add(backZipFlap, backZipPull);

    const buildDroneAssembly = (name, origin, rotXYZ, totalLen, rBase, isBass) => {
        const grp = makeGroup(`${name}_group`);
        grp.position.set(origin[0], origin[1], origin[2]);
        grp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        bagGrp.add(grp);

        const stockH = 0.095 * S;
        const stockGeo = makeLatheProfile([
            [0, -0.038 * S], [L.rStock * 1.12, -0.035 * S], [L.rStock * 1.18, 0.010 * S],
            [L.rStock * 0.96, 0.038 * S], [L.rStock * 1.04, stockH - 0.012 * S],
            [L.rStock * 0.92, stockH], [0, stockH]
        ], 14);
        const stockMesh = markNamedPart(makeMesh(`${name}_stock`, stockGeo, matPipeWood));
        grp.add(stockMesh);
        stockGeo.dispose();

        const stockFerGeo = makeLatheProfile([
            [0, stockH - 0.022 * S], [L.rStock * 1.10, stockH - 0.022 * S],
            [L.rStock * 1.14, stockH - 0.008 * S], [L.rStock * 1.06, stockH + 0.004 * S], [0, stockH + 0.004 * S]
        ], 14);
        grp.add(makeMesh(`${name}_stock_ferrule`, stockFerGeo, matMetal));
        stockFerGeo.dispose();

        const yLowEnd = stockH + totalLen * (isBass ? 0.34 : 0.44);
        const lowGeo = makeLatheProfile([
            [0, stockH - 0.010 * S], [rBase * 0.92, stockH - 0.010 * S],
            [rBase * 1.05, stockH + 0.04 * S], [rBase * 0.94, yLowEnd - 0.025 * S],
            [rBase * 1.12, yLowEnd], [0, yLowEnd]
        ], 14);
        grp.add(makeMesh(`${name}_lower_joint`, lowGeo, matPipeWood));
        lowGeo.dispose();

        const proj1Geo = makeLatheProfile([
            [0, yLowEnd - 0.016 * S], [rBase * 1.38, yLowEnd - 0.012 * S],
            [rBase * 1.48, yLowEnd], [rBase * 1.32, yLowEnd + 0.014 * S], [0, yLowEnd + 0.014 * S]
        ], 14);
        grp.add(makeMesh(`${name}_projecting_mount_1`, proj1Geo, matIvory));
        proj1Geo.dispose();

        const slideY0 = yLowEnd + 0.008 * S;
        const slideY1 = slideY0 + 0.026 * S;
        const slideGeo = makeLatheProfile([
            [0, slideY0], [rBase * 0.86, slideY0], [rBase * 0.86, slideY1], [0, slideY1]
        ], 12);
        grp.add(makeMesh(`${name}_tuning_slide`, slideGeo, matMetal));
        slideGeo.dispose();

        const yBellStart = stockH + totalLen * 0.80;
        const upperGeo = makeLatheProfile([
            [0, slideY1 - 0.008 * S], [rBase * 0.96, slideY1],
            [rBase * 1.02, (slideY1 + yBellStart) * 0.5],
            [rBase * 1.10, yBellStart], [0, yBellStart]
        ], 14);
        grp.add(makeMesh(`${name}_upper_joint`, upperGeo, matPipeWood));
        upperGeo.dispose();

        if (isBass) {
            const yMidMount = (slideY1 + yBellStart) * 0.52;
            const projMidGeo = makeLatheProfile([
                [0, yMidMount - 0.014 * S], [rBase * 1.36, yMidMount - 0.010 * S],
                [rBase * 1.44, yMidMount], [rBase * 1.30, yMidMount + 0.012 * S], [0, yMidMount + 0.012 * S]
            ], 14);
            grp.add(makeMesh(`${name}_projecting_mount_mid`, projMidGeo, matIvory));
            projMidGeo.dispose();
        }

        const yTop = stockH + totalLen;
        const bellGeo = makeLatheProfile([
            [0, yBellStart - 0.010 * S], [rBase * 1.12, yBellStart],
            [rBase * 1.35, yBellStart + totalLen * 0.06],
            [rBase * 1.82, yTop - 0.024 * S], [rBase * 1.68, yTop - 0.010 * S],
            [0, yTop - 0.010 * S]
        ], 16);
        grp.add(markNamedPart(makeMesh(`${name}_bell_cup`, bellGeo, matPipeWood)));
        bellGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, yTop - 0.016 * S], [rBase * 1.76, yTop - 0.014 * S],
            [rBase * 1.88, yTop - 0.004 * S], [rBase * 1.54, yTop + 0.006 * S], [0, yTop + 0.006 * S]
        ], 16);
        grp.add(makeMesh(`${name}_ivory_crown`, crownGeo, matIvory));
        crownGeo.dispose();

        const boreGeo = makeLatheProfile([
            [0, yTop - 0.002 * S], [rBase * 0.92, yTop - 0.002 * S],
            [rBase * 0.92, yTop + 0.008 * S], [0, yTop + 0.008 * S]
        ], 12);
        grp.add(makeMesh(`${name}_bore_cap`, boreGeo, matBoreDark, false));
        boreGeo.dispose();

        return { grp, origin, rotXYZ, stockH, yTieLow: yLowEnd + 0.028 * S, yTieHigh: yBellStart - 0.032 * S };
    };

    const bassOrigin = [-0.105 * S, L.bagCenterY + 0.056 * S, -0.022 * S];
    const bassRot = [-0.17, 0.0, 0.34];
    const bassDrone = buildDroneAssembly('drone_bass', bassOrigin, bassRot, L.bassLen, L.rDroneBase * 1.12, true);

    const tenor1Origin = [-0.028 * S, L.bagCenterY + 0.064 * S, 0.018 * S];
    const tenor1Rot = [0.05, 0.0, 0.16];
    const tenor1Drone = buildDroneAssembly('drone_tenor_inner', tenor1Origin, tenor1Rot, L.tenor1Len, L.rDroneBase, false);

    const tenor2Origin = [0.048 * S, L.bagCenterY + 0.054 * S, 0.040 * S];
    const tenor2Rot = [0.20, 0.0, -0.02];
    const tenor2Drone = buildDroneAssembly('drone_tenor_outer', tenor2Origin, tenor2Rot, L.tenor2Len, L.rDroneBase * 0.96, false);

    const blowOrigin = [0.132 * S, L.bagCenterY + 0.042 * S, 0.026 * S];
    const blowRot = [0.15, 0.0, -0.50];
    const blowGrp = makeGroup('blowpipe_group');
    blowGrp.position.set(blowOrigin[0], blowOrigin[1], blowOrigin[2]);
    blowGrp.rotation.set(blowRot[0], blowRot[1], blowRot[2]);
    bagGrp.add(blowGrp);

    const blowStockGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rStock * 0.98, -0.030 * S], [L.rStock * 1.04, 0.012 * S],
        [L.rStock * 0.88, 0.068 * S], [0, 0.068 * S]
    ], 14);
    blowGrp.add(markNamedPart(makeMesh('blowpipe_stock', blowStockGeo, matPipeWood)));
    blowStockGeo.dispose();

    const blowFerGeo = makeLatheProfile([
        [0, 0.052 * S], [L.rStock * 0.98, 0.052 * S], [L.rStock * 1.02, 0.072 * S], [0, 0.072 * S]
    ], 14);
    blowGrp.add(makeMesh('blowpipe_ferrule', blowFerGeo, matMetal));
    blowFerGeo.dispose();

    const blowTubeGeo = makeLatheProfile([
        [0, 0.060 * S], [L.rBlowBase * 1.02, 0.068 * S],
        [L.rBlowBase * 0.90, L.blowLen * 0.72], [L.rBlowBase * 1.08, L.blowLen * 0.80],
        [L.rBlowBase * 0.76, L.blowLen * 0.84], [0, L.blowLen * 0.84]
    ], 14);
    blowGrp.add(markNamedPart(makeMesh('blowpipe_tube', blowTubeGeo, matPipeWood)));
    blowTubeGeo.dispose();

    const mouthpieceGeo = makeLatheProfile([
        [0, L.blowLen * 0.80], [L.rBlowBase * 0.96, L.blowLen * 0.82],
        [L.rBlowBase * 0.68, L.blowLen * 0.94], [L.rBlowBase * 0.80, L.blowLen],
        [0, L.blowLen]
    ], 12);
    blowGrp.add(makeMesh('blowpipe_mouthpiece', mouthpieceGeo, matIvory));
    mouthpieceGeo.dispose();

    const chanterOrigin = [0.212 * S, L.bagCenterY + 0.008 * S, 0.012 * S];
    const chanterRot = [0.10, 0.0, -2.52];
    const chanterGrp = makeGroup('chanter_group');
    chanterGrp.position.set(chanterOrigin[0], chanterOrigin[1], chanterOrigin[2]);
    chanterGrp.rotation.set(chanterRot[0], chanterRot[1], chanterRot[2]);
    bagGrp.add(chanterGrp);

    const chanterStockGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rStock * 1.08, -0.032 * S], [L.rStock * 1.12, 0.014 * S],
        [L.rStock * 0.94, 0.068 * S], [0, 0.068 * S]
    ], 14);
    chanterGrp.add(markNamedPart(makeMesh('chanter_stock', chanterStockGeo, matPipeWood)));
    chanterStockGeo.dispose();

    const chanterFerGeo = makeLatheProfile([
        [0, 0.052 * S], [L.rStock * 1.06, 0.052 * S], [L.rStock * 1.10, 0.072 * S], [0, 0.072 * S]
    ], 14);
    chanterGrp.add(makeMesh('chanter_ferrule', chanterFerGeo, matMetal));
    chanterFerGeo.dispose();

    const chanterPipeGeo = makeLatheProfile([
        [0, 0.060 * S], [L.rChanterBase * 0.88, 0.072 * S],
        [L.rChanterBase * 1.06, L.chanterLen * 0.65],
        [L.rChanterBase * 1.48, L.chanterLen - 0.022 * S],
        [0, L.chanterLen - 0.022 * S]
    ], 16);
    chanterGrp.add(markNamedPart(makeMesh('chanter_melody_pipe', chanterPipeGeo, matPipeWood)));
    chanterPipeGeo.dispose();

    const chanterSoleGeo = makeLatheProfile([
        [0, L.chanterLen - 0.028 * S], [L.rChanterBase * 1.54, L.chanterLen - 0.024 * S],
        [L.rChanterBase * 1.88, L.chanterLen - 0.008 * S],
        [L.rChanterBase * 1.72, L.chanterLen + 0.004 * S], [0, L.chanterLen + 0.004 * S]
    ], 16);
    chanterGrp.add(makeMesh('chanter_ivory_sole', chanterSoleGeo, matIvory));
    chanterSoleGeo.dispose();

    const chanterBoreGeo = makeLatheProfile([
        [0, L.chanterLen - 0.004 * S], [L.rChanterBase * 0.95, L.chanterLen - 0.004 * S],
        [L.rChanterBase * 0.95, L.chanterLen + 0.006 * S], [0, L.chanterLen + 0.006 * S]
    ], 12);
    chanterGrp.add(makeMesh('chanter_bore_cap', chanterBoreGeo, matBoreDark, false));
    chanterBoreGeo.dispose();

    const holeGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.006 * S, 8);
    for (let i = 0; i < 7; i++) {
        const u = 0.28 + i * 0.095;
        const yHole = L.chanterLen * u;
        const rAtY = L.rChanterBase * (0.90 + u * 0.42);
        const holeMesh = makeMesh(`chanter_finger_hole_${i + 1}`, holeGeo, matBoreDark, false);
        holeMesh.rotation.x = Math.PI * 0.5;
        holeMesh.position.set(0, yHole, rAtY - 0.001 * S);
        chanterGrp.add(holeMesh);
    }
    holeGeo.dispose();

    if (hasDroneCords) {
        const pBass = evalPipePoint(bassOrigin, bassRot, bassDrone.yTieHigh);
        const pTen1 = evalPipePoint(tenor1Origin, tenor1Rot, tenor1Drone.yTieHigh);
        const pTen2 = evalPipePoint(tenor2Origin, tenor2Rot, tenor2Drone.yTieHigh);

        const midBT1 = [
            (pBass[0] + pTen1[0]) * 0.5,
            (pBass[1] + pTen1[1]) * 0.5 - 0.048 * S,
            (pBass[2] + pTen1[2]) * 0.5 + 0.012 * S
        ];
        const midT1T2 = [
            (pTen1[0] + pTen2[0]) * 0.5,
            (pTen1[1] + pTen2[1]) * 0.5 - 0.044 * S,
            (pTen1[2] + pTen2[2]) * 0.5 + 0.014 * S
        ];

        const cordSpan1 = markNamedPart(makeMesh('drone_cord_span_1', makeTaperedTube([pBass, midBT1, pTen1], 0.0065 * S, 14, 8), matCord));
        const cordSpan2 = markNamedPart(makeMesh('drone_cord_span_2', makeTaperedTube([pTen1, midT1T2, pTen2], 0.0065 * S, 14, 8), matCord));
        bagGrp.add(cordSpan1, cordSpan2);

        const knotGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        const tasselGeo = makeLatheProfile([
            [0, -0.072 * S], [0.022 * S, -0.070 * S], [0.018 * S, -0.032 * S],
            [0.010 * S, -0.014 * S], [0.014 * S, -0.004 * S], [0, 0.004 * S]
        ], 12);

        for (const [idx, anchor] of [midBT1, midT1T2].entries()) {
            const dropEnd = [anchor[0], anchor[1] - 0.045 * S, anchor[2]];
            bagGrp.add(makeMesh(`drone_tassel_stem_${idx + 1}`, makeTaperedTube([anchor, dropEnd], 0.005 * S, 6, 6), matCord));
            const knot = makeMesh(`drone_tassel_knot_${idx + 1}`, knotGeo, matMetal);
            knot.position.set(dropEnd[0], dropEnd[1], dropEnd[2]);
            const bell = markNamedPart(makeMesh(`drone_tassel_fringe_${idx + 1}`, tasselGeo, matCord));
            bell.position.set(dropEnd[0], dropEnd[1] - 0.004 * S, dropEnd[2]);
            bagGrp.add(knot, bell);
        }
        knotGeo.dispose();
        tasselGeo.dispose();

        const ribbonAnchor = evalPipePoint(bassOrigin, bassRot, bassDrone.yTieLow);
        const ribbonPivot = markNamedPart(makeBonePivot('ribbon_pivot', animGroup, ribbonAnchor, {
            role: 'cloth_chain', kind: 'skinned_bone', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        }));
        const ribbonPts = [
            [0, 0, 0],
            [-0.024 * S, -0.068 * S, -0.010 * S],
            [-0.042 * S, -0.145 * S, -0.016 * S],
            [-0.032 * S, -0.225 * S, -0.008 * S]
        ];
        const ribbonRadii = [0.014 * S, 0.020 * S, 0.024 * S, 0.018 * S];
        makeSkinnedTube('clan_drone_ribbon', ribbonPts, ribbonRadii, matBag, {
            boneCount: 3, bonePrefix: 'ribbon', parent: ribbonPivot,
            pinRoot: true, ignoreGroundAlign: true, profile: 'ribbon', aspect: 0.28,
            normalHint: [0, 0, 1]
        });
    }

    let standGrp = null;
    if (hasStageStand) {
        standGrp = makeGroup('stage_display_stand_group');
        animGroup.add(standGrp);

        const plinthMesh = markNamedPart(makeMesh('stand_walnut_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smoothness)), matStandWood));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.012 * S, 0);
        standGrp.add(plinthMesh);

        const plinthTier = makeMesh('stand_plinth_upper_step', makeRoundedBox(L.plinthW - 0.045 * S, 0.024 * S, L.plinthD - 0.045 * S, 0.010 * S, 2, L.smoothness), matVelvet);
        plinthTier.position.set(0, L.plinthH + 0.022 * S, 0);
        standGrp.add(plinthTier);

        const footGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_brass_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
                standGrp.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueFrame = markNamedPart(makeMesh('stand_brass_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal));
        mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002 * S, [0, 0, 0], standGrp);
        mountSurfaceDecal('stand_brass_plaque_text', plaqueFrame, matPlaqueDecal, [0.162 * S, 0.046 * S], {
            face: '+z', surfaceOffset: 0.004 * S
        });

        const rearRecess = makeMesh('stand_rear_service_bay', makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.62, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S), matStandWood);
        rearRecess.rotation.y = Math.PI;
        rearRecess.position.set(0, L.plinthH * 0.5 + 0.012 * S, -L.plinthD * 0.5 + 0.006 * S);
        standGrp.add(rearRecess);

        const postBaseY = L.plinthH + 0.024 * S;
        const cradleY = L.bagCenterY - L.rBagY - 0.022 * S;
        const postGeo = makeLatheProfile([
            [0, postBaseY - 0.012 * S], [0.048 * S, postBaseY], [0.036 * S, postBaseY + 0.028 * S],
            [L.standPostR * 1.15, postBaseY + 0.045 * S], [L.standPostR, cradleY - 0.022 * S],
            [L.standPostR * 1.45, cradleY - 0.010 * S], [L.standPostR * 1.25, cradleY + 0.012 * S],
            [0, cradleY + 0.012 * S]
        ], 14);
        standGrp.add(markNamedPart(makeMesh('stand_brass_column', postGeo, matMetal)));
        postGeo.dispose();

        const cradlePts = [
            [-0.125 * S, cradleY + 0.068 * S, 0],
            [-0.075 * S, cradleY + 0.016 * S, 0],
            [0, cradleY + 0.004 * S, 0],
            [0.075 * S, cradleY + 0.022 * S, 0],
            [0.120 * S, cradleY + 0.062 * S, 0]
        ];
        const cradleArc = markNamedPart(makeMesh('stand_velvet_cradle', makeTaperedTube(cradlePts, 0.022 * S, 16, 10, { profile: 'strap', aspect: 1.5 }), matVelvet));
        standGrp.add(cradleArc);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`stand_cradle_brace_${sgn > 0 ? 'l' : 'r'}`, [0, postBaseY + 0.055 * S, 0], [sgn * 0.082 * S, cradleY + 0.022 * S, 0], 0.0085 * S, matMetal, { parent: standGrp, embed: 0.012 * S });
        }

        const lampX = -L.plinthW * 0.34;
        const lampZ = L.plinthD * 0.30;
        const lampHousing = markNamedPart(makeMesh('stand_stage_uplight_body', makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.008 * S, 2, 2.4), matMetal));
        lampHousing.position.set(lampX, L.plinthH + 0.044 * S, lampZ);
        lampHousing.rotation.set(-0.36, 0.42, 0);
        const lampLens = makeMesh('stand_stage_uplight_lens', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 12), matGlow, false);
        lampLens.position.set(lampX + 0.006 * S, L.plinthH + 0.058 * S, lampZ - 0.006 * S);
        lampLens.rotation.set(-0.36, 0.42, 0);
        standGrp.add(lampHousing, lampLens);
    }

    addSocket('grip', animGroup, [0, L.bagCenterY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('top_stack', animGroup, [0, L.bagCenterY - L.rBagY, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(bagGrp, { name: 'col_bagpipes_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (standGrp) {
        addAutoCollider(standGrp, { name: 'col_stage_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}