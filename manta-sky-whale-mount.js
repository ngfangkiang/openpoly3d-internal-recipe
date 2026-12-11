// Asset: manta_sky_whale_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Manta-Winged Sky-Whale Airship Mount — Aquatic Flyer Rig with 3-Stage Z-Fold Manta Wings,
// Articulated Propulsion Tail, Conformed Dorsal Airship Skiff/Pavilion & Ventral Aether Core.

export const meta = {
    id: 'manta_sky_whale_mount',
    name: 'Manta-Winged Sky-Whale Airship Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'airship_deck', 'bioluminescent_vents'],
    sceneTags: ['sky_whale', 'manta', 'airship', 'mount', 'fantasy', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_azure', options: ['celestial_azure', 'aether_ivory', 'twilight_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.30, min: 1.90, max: 2.70, step: 0.20 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.95, step: 0.15 },
        gondolaStyle: { type: 'select', group: 'structure', default: 'skiff_deck', options: ['skiff_deck', 'saddle_harness', 'royal_pavilion'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sky-Whale Skiff',
            values: { colorway: 'celestial_azure', accentColor: '', bodyLength: 2.30, wingSpan: 1.55, gondolaStyle: 'skiff_deck', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Calf Harness',
            values: { colorway: 'aether_ivory', accentColor: '', bodyLength: 1.90, wingSpan: 1.20, gondolaStyle: 'saddle_harness', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Sky Leviathan',
            values: { colorway: 'twilight_plum', accentColor: '', bodyLength: 2.70, wingSpan: 1.95, gondolaStyle: 'royal_pavilion', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Aether Cruise',
            values: { colorway: 'celestial_azure', accentColor: '#00E5FF', bodyLength: 2.30, wingSpan: 1.65, gondolaStyle: 'skiff_deck', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Ivory Pavilion',
            values: { colorway: 'aether_ivory', accentColor: '#FF9E2C', bodyLength: 2.50, wingSpan: 1.80, gondolaStyle: 'royal_pavilion', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sky_captain_navigator', 'aether_compass_lantern', 'cloud_skiff_dock_tower', 'gilded_aether_glider_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeFaceted, makeFlaredRoof,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, buildCreatureFin, buildCreatureTail,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_azure', 'aether_ivory', 'twilight_plum'], 'celestial_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.90, 2.70, 2.30);
    const wingSpan = clamp(options.wingSpan, 1.20, 1.95, 1.55);
    const gondolaStyle = pick(options.gondolaStyle, ['skiff_deck', 'saddle_harness', 'royal_pavilion'], 'skiff_deck');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, gondolaStyle, nightMode, scale: S });

    const PALETTES = {
        celestial_azure: {
            body: '#255B8A', belly: '#E8E3D5', wing: '#1E4A73',
            wood: '#8C5C34', cloth: '#C93B4B', leather: '#5A3A22',
            brass: '#D4A24C', iron: '#3A414A', glow: '#00E5FF'
        },
        aether_ivory: {
            body: '#6E8EA8', belly: '#F7F2E6', wing: '#4F728F',
            wood: '#9C6B3F', cloth: '#2F6FD6', leather: '#6B4428',
            brass: '#DFB15B', iron: '#434B54', glow: '#FF9E2C'
        },
        twilight_plum: {
            body: '#3C2F66', belly: '#DFD4E8', wing: '#2B204D',
            wood: '#6E4726', cloth: '#D4A24C', leather: '#472C1A',
            brass: '#D9A752', iron: '#323740', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSkiff = gondolaStyle === 'skiff_deck' || gondolaStyle === 'royal_pavilion';
    const hasPavilion = gondolaStyle === 'royal_pavilion';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.38 * S,
        headLen: 0.72 * S,
        wingSpan: wingSpan * S,
        humerusLen: wingSpan * 0.34 * S,
        radiusLen: wingSpan * 0.36 * S,
        manusLen: wingSpan * 0.32 * S,
        tailLen: 1.05 * S,
        deckW: 0.68 * S,
        deckL: 1.12 * S,
        deckH: 0.08 * S,
        railH: 0.24 * S,
        pavilionH: 0.62 * S,
        hasSkiff,
        hasPavilion
    });

    const matBody = makeMat('mat_whale_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.05, microTexture: true, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_whale_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matWing = makeMat('mat_manta_wing', 'secondary_trim', {
        color: pal.wing, roughness: 0.44, metalness: 0.04, side: THREE.DoubleSide, microTexture: true, microKind: 'hide_wrinkle'
    });
    const matWood = makeMat('mat_airship_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matLeather = makeMat('mat_harness_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matCloth = makeMat('mat_airship_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_airship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_airship_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_aether_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const compassDecalMat = makeCanvasDecal('decal_sky_compass', (ctx, w, h) => {
        ctx.fillStyle = '#182433';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
            ctx.lineTo(cx + Math.cos(a) * rad * (i % 2 === 0 ? 0.90 : 0.62), cy + Math.sin(a) * rad * (i % 2 === 0 ? 0.90 : 0.62));
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rad * 0.68, w * 0.25);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    const crestDecalMat = makeCanvasDecal('decal_airship_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D2939';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.22, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AETHER', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whale_body) matByName.mat_whale_body.color.set(p.body);
        if (matByName.mat_whale_belly) matByName.mat_whale_belly.color.set(p.belly);
        if (matByName.mat_manta_wing) matByName.mat_manta_wing.color.set(p.wing);
        if (matByName.mat_airship_wood) matByName.mat_airship_wood.color.set(p.wood);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_airship_cloth) matByName.mat_airship_cloth.color.set(p.cloth);
        if (matByName.mat_airship_brass) matByName.mat_airship_brass.color.set(p.brass);
        if (matByName.mat_airship_iron) matByName.mat_airship_iron.color.set(p.iron);
        if (matByName.mat_aether_glow) {
            matByName.mat_aether_glow.color.set(g);
            setDayEmissive(matByName.mat_aether_glow, g, 0.42);
            setNightEmissive(matByName.mat_aether_glow, g, 1.75);
        }
    });

    // ---- 1. Root Body & Sky-Whale Hydrodynamic Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.56, 0.035 * S, {
        dorsalRidge: 0.07, sternalKeel: 0.14, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('sky_whale_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(20, 14), radialSeg: lodSeg(16, 12) }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.44);
    const sMid = torsoSpec.evalAtZ(0.04 * S);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    // Ventral whale belly + sculpted throat pleats
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.len * 0.64, 0.014 * S, 1 / (sMid.rx * 1.15), 0, { segX: 10, segY: 12, oval: 0.86 });
    const bellyMesh = makeMesh('sky_whale_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.06 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const pleatAngles = [-34, -17, 0, 17, 34];
    for (const [idx, deg] of pleatAngles.entries()) {
        const ang = Math.PI + (deg * Math.PI) / 180;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const z = L.halfL * (0.62 - k * 0.24);
            pts.push(torsoSpec.evalSurfaceAt(z, ang, 0.006 * S));
        }
        const pGeo = makeTaperedTube(pts, [0.008 * S, 0.014 * S, 0.014 * S, 0.011 * S, 0.008 * S, 0.005 * S], 10, 5, { profile: 'd_trim', normalHint: [0, -1, 0] });
        bodyPivot.add(makeMesh(`whale_belly_pleat_${idx + 1}`, pGeo, matBelly));
        pGeo.dispose();
    }

    // Flank bioluminescent aether gill louvers (3 per side)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const gz = L.halfL * (0.48 - i * 0.14);
            const gPt = torsoSpec.evalSurfaceAt(gz, sgn * (96 * Math.PI / 180), 0.006 * S);
            const louverGeo = makeTaperedTube(
                [[0, 0.095 * S, 0.022 * S], [sgn * 0.016 * S, 0, 0], [0, -0.095 * S, 0.022 * S]],
                [0.012 * S, 0.020 * S, 0.012 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const louver = makeMesh(`whale_gill_louver_${tag}_${i + 1}`, louverGeo, matWing);
            louver.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(louver);
            louverGeo.dispose();

            const glowSlitGeo = makeTaperedTube(
                [[0, 0.068 * S, 0.014 * S], [sgn * 0.012 * S, 0, 0], [0, -0.068 * S, 0.014 * S]],
                [0.005 * S, 0.009 * S, 0.005 * S], 6, 5
            );
            const glowSlit = makeMesh(`whale_gill_glow_${tag}_${i + 1}`, glowSlitGeo, matGlow, false);
            glowSlit.position.set(gPt[0] + sgn * 0.006 * S, gPt[1], gPt[2] - 0.012 * S);
            bodyPivot.add(glowSlit);
            glowSlitGeo.dispose();
        }
    }

    // ---- 2. Sky-Whale Head, Manta Cephalic Lobes & Brass Brow Diadem ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.06 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.64 * S,
        craniumH: 0.44 * S,
        snoutW: 0.48 * S,
        snoutH: 0.28 * S,
        snoutDrop: 0.025 * S
    };
    const headMesh = markNamedPart(makeMesh('sky_whale_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matWing, teeth: matBelly
    }, { archetypeRole: 'abyssal_predator', irisColor: glowHex, fangPairs: 2 });

    // Conformed brass brow diadem + aether navigation crystal
    const diademGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.08, tEnd: 0.56, spanAngleDeg: 102, thickness: 0.018 * S, clearance: 0.008 * S, crestHeight: 0.042 * S
    });
    headPivot.add(makeMesh('whale_brow_diadem', diademGeo, matBrass));
    diademGeo.dispose();

    const crownPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.042 * S);
    const crownGem = makeMesh('whale_brow_crystal', makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)), matGlow, false);
    crownGem.position.set(crownPt[0], crownPt[1], crownPt[2]);
    crownGem.scale.set(0.85, 0.70, 1.35);
    headPivot.add(crownGem);

    // Manta cephalic horn lobes + cheek harness rings
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lobeAnchor = evalCreatureHeadPoint(headSpec, 0.56, sgn * 84, -0.025 * S);
        const lobeGeo = makeTaperedTube([
            lobeAnchor,
            [lobeAnchor[0] + sgn * 0.14 * S, lobeAnchor[1] - 0.03 * S, lobeAnchor[2] + 0.18 * S],
            [lobeAnchor[0] + sgn * 0.18 * S, lobeAnchor[1] + 0.01 * S, lobeAnchor[2] + 0.42 * S],
            [lobeAnchor[0] + sgn * 0.09 * S, lobeAnchor[1] + 0.04 * S, lobeAnchor[2] + 0.58 * S]
        ], [0.068 * S, 0.056 * S, 0.036 * S, 0.014 * S], 12, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] });
        headPivot.add(makeMesh(`manta_cephalic_lobe_${tag}`, lobeGeo, matWing));
        lobeGeo.dispose();

        const lobeRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 6, 12);
        const lobeRing = makeMesh(`manta_lobe_ring_${tag}`, lobeRingGeo, matBrass);
        lobeRing.position.set(lobeAnchor[0] + sgn * 0.16 * S, lobeAnchor[1] - 0.01 * S, lobeAnchor[2] + 0.28 * S);
        lobeRing.rotation.y = sgn * 0.25;
        headPivot.add(lobeRing);
        lobeRingGeo.dispose();

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 96, 0.006 * S);
        const cheekRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 12);
        const cheekRing = makeMesh(`whale_bridle_ring_${tag}`, cheekRingGeo, matBrass);
        cheekRing.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekRing.rotation.y = Math.PI * 0.5;
        headPivot.add(cheekRing);
        cheekRingGeo.dispose();
    }

    // ---- 3. 3-Stage Articulated Manta Wings (+X = Left, -X = Right) ----
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPos = [sgn * (sFront.rx * 0.78), sFront.cy - 0.01 * S, L.halfL * 0.24];
        const flankAnchor = [sgn * (sRear.rx * 0.72), sRear.cy - 0.02 * S, -L.halfL * 0.38];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapPos,
            flankAnchorInHub: flankAnchor,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.0
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        // Skinned manta wing membrane (receiveShadow: false to prevent DoubleSide shadow acne)
        makeSkinnedWingMembrane(`manta_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWing, {
            parent: bodyPivot,
            segU: lodSeg(14, 10),
            segV: lodSeg(8, 6),
            scallopDepth: 0.08,
            camber: 0.075,
            expectedNormal: chain.wingPlaneNormal,
            receiveShadow: false
        });

        // Sculpted muscular leading-edge wing spars
        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.082 * S, 0.058 * S], 8, 8);
        chain.shoulderHost.add(makeMesh(`manta_wing_humerus_${side}`, humGeo, matBody));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.056 * S, 0.038 * S], 8, 8);
        chain.elbowHost.add(makeMesh(`manta_wing_radius_${side}`, radGeo, matBody));
        radGeo.dispose();

        const manGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.036 * S, 0.014 * S], 8, 6);
        chain.wristHost.add(makeMesh(`manta_wing_manus_${side}`, manGeo, matBody));
        manGeo.dispose();

        // Secondary finger ribs (skipping leading edge)
        for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            const fGeo = makeTaperedTube([spar.start, spar.end], [0.016 * S, 0.007 * S], 6, 5);
            chain.wristHost.add(makeMesh(`manta_wing_rib_${side}_${fIdx}`, fGeo, matBody));
            fGeo.dispose();
        }

        // Brass elbow cuff + glowing wingtip navigation lantern pod
        const elbowCuffGeo = new THREE.TorusGeometry(0.054 * S, 0.014 * S, 6, 12);
        const elbowCuff = makeMesh(`manta_elbow_band_${side}`, elbowCuffGeo, matBrass);
        elbowCuff.rotation.y = Math.PI * 0.5;
        chain.elbowHost.add(elbowCuff);
        elbowCuffGeo.dispose();

        const tipPod = makeMesh(`manta_wingtip_beacon_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), matGlow, false);
        tipPod.position.set(chain.manusEndLocal[0], chain.manusEndLocal[1], chain.manusEndLocal[2]);
        chain.wristHost.add(tipPod);
    }

    // ---- 4. Dorsal Stabilizer Fin, Propulsion Tail & Horizontal Whale Flukes ----
    buildCreatureFin('sky_whale_dorsal_rudder', torsoSpec, matWing, {
        scale: S, placement: 'dorsal', zStart: -0.44 * S, zEnd: -L.halfL * 0.86,
        finSpan: 0.34 * S, sweepBack: 0.26 * S, thickness: 0.026 * S, rayMat: matBrass, parent: bodyPivot
    });

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'sky_whale_tail',
        length: L.tailLen, rMid: 0.14 * S, rTip: 0.056 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-24, 24] } });
    }

    // Horizontal airfoil whale tail flukes (l & r) embedded into tipBone
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flukeGeo = makeLoftSurface([
            [0, 0, 0.03 * S],
            [sgn * 0.24 * S, 0.01 * S, -0.08 * S],
            [sgn * 0.52 * S, 0.02 * S, -0.24 * S],
            [sgn * 0.68 * S, 0.01 * S, -0.36 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.054 * S, chord: 0.34 * S },
            { t: 0.4, profile: 'airfoil', thickness: 0.038 * S, chord: 0.30 * S },
            { t: 0.8, profile: 'airfoil', thickness: 0.020 * S, chord: 0.18 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.06 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        tailRes.tipBone.add(makeMesh(`sky_whale_fluke_${side}`, flukeGeo, matWing));
        flukeGeo.dispose();

        const flukeCap = makeMesh(`whale_fluke_cap_${side}`, makeRoundedBox(0.055 * S, 0.034 * S, 0.095 * S, 0.012 * S), matBrass);
        flukeCap.position.set(sgn * 0.32 * S, 0.012 * S, -0.06 * S);
        flukeCap.rotation.y = -sgn * 0.42;
        tailRes.tipBone.add(flukeCap);
    }

    const tailBeacon = makeMesh('whale_tail_beacon', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matGlow, false);
    tailBeacon.position.set(0, 0.048 * S, -0.02 * S);
    tailRes.tipBone.add(tailBeacon);

    // ---- 5. Harness Straps, Ventral Aether Core & Dorsal Airship Deck/Pavilion ----
    const saddlePadGeo = makeConformedSaddlePad(torsoSpec, -0.46 * S, 0.54 * S, {
        segZ: 12, segA: 12, spanAngleDeg: 132, thickness: 0.028 * S, clearance: 0.008 * S
    });
    bodyPivot.add(makeMesh('whale_saddle_pad', saddlePadGeo, matLeather));
    saddlePadGeo.dispose();

    // Two circumferential belly girth straps + brass buckles
    const girthZs = [0.34 * S, -0.24 * S];
    for (const [idx, gz] of girthZs.entries()) {
        const ringPts = [];
        for (let k = 0; k < 20; k++) {
            const ang = (k / 20) * Math.PI * 2;
            ringPts.push(torsoSpec.evalSurfaceAt(gz, ang, 0.014 * S));
        }
        const strapGeo = makeTaperedTube(ringPts, 0.024 * S, 20, 6, { closed: true, profile: 'strap', aspect: 0.38 });
        bodyPivot.add(makeMesh(`harness_girth_strap_${idx + 1}`, strapGeo, matLeather));
        strapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const bPt = torsoSpec.evalSurfaceAt(gz, sgn * (68 * Math.PI / 180), 0.022 * S);
            const buckle = makeMesh(`harness_buckle_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.010 * S), matBrass);
            buckle.position.set(bPt[0], bPt[1], bPt[2]);
            bodyPivot.add(buckle);
        }
    }

    // Ventral Aether Buoyancy Core Pod (energy_core hardware contract)
    const keelBaseY = sMid.botY - 0.055 * S;
    const keelPodGeo = makeLatheProfile([
        [0, -0.18 * S], [0.09 * S, -0.15 * S], [0.14 * S, 0], [0.09 * S, 0.15 * S], [0, 0.18 * S]
    ], lodSeg(12, 8));
    const keelPod = makeMesh('ventral_aether_cradle', keelPodGeo, matBrass);
    keelPod.rotation.x = Math.PI * 0.5;
    keelPod.position.set(0, keelBaseY, 0.05 * S);
    bodyPivot.add(keelPod);
    keelPodGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, keelBaseY - 0.055 * S, 0.05 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const rCrystal = 0.095 * S;
    const coreCrystal = makeMesh('ventral_aether_crystal', makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)), matGlow, false);
    coreCrystal.scale.set(0.85, 0.72, 1.55);
    corePivot.add(coreCrystal);

    // Asymmetric flank bedroll (right flank behind saddle)
    buildSaddleBedroll('airship_flank_bedroll', torsoSpec, {
        cloth: matCloth, strap: matLeather, buckle: matBrass
    }, { scale: S, placement: 'flank_longitudinal', side: 'r', zCenter: -0.34 * S, angRad: -0.92, radius: 0.075 * S, length: 0.42 * S, parent: bodyPivot });

    // Asymmetric port-side brass supply satchel (left flank)
    const bagPt = torsoSpec.evalSurfaceAt(-0.22 * S, 0.98, 0.032 * S);
    const satchel = makeMesh('airship_port_satchel', makeRoundedBox(0.11 * S, 0.18 * S, 0.24 * S, 0.025 * S), matLeather);
    satchel.position.set(bagPt[0], bagPt[1], bagPt[2]);
    satchel.rotation.z = -0.32;
    bodyPivot.add(satchel);
    const satchelClasp = makeMesh('airship_satchel_clasp', makeRoundedBox(0.032 * S, 0.048 * S, 0.048 * S, 0.008 * S), matBrass);
    satchelClasp.position.set(bagPt[0] + 0.048 * S, bagPt[1] - 0.015 * S, bagPt[2]);
    bodyPivot.add(satchelClasp);

    let riderSeatY = sMid.topY + 0.08 * S;
    let riderSeatZ = 0.04 * S;

    if (!L.hasSkiff) {
        // Compact Saddle Harness Mode
        const pommel = makeMesh('saddle_pommel', makeRoundedBox(0.32 * S, 0.16 * S, 0.11 * S, 0.032 * S), matWood);
        pommel.position.set(0, sFront.topY + 0.06 * S, 0.36 * S);
        bodyPivot.add(pommel);

        const cantle = makeMesh('saddle_cantle', makeRoundedBox(0.36 * S, 0.20 * S, 0.10 * S, 0.035 * S), matWood);
        cantle.position.set(0, sMid.topY + 0.09 * S, -0.26 * S);
        cantle.rotation.x = -0.18;
        bodyPivot.add(cantle);

        const seatCushion = makeMesh('saddle_seat_cushion', makeRoundedBox(0.32 * S, 0.065 * S, 0.46 * S, 0.024 * S), matCloth);
        seatCushion.position.set(0, sMid.topY + 0.045 * S, 0.06 * S);
        bodyPivot.add(seatCushion);

        for (const sgn of [-1, 1]) {
            const stPt = torsoSpec.evalSurfaceAt(0.10 * S, sgn * (72 * Math.PI / 180), 0.035 * S);
            const stirrup = makeMesh(`saddle_stirrup_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.055 * S, 0.011 * S, 6, 12), matBrass);
            stirrup.position.set(stPt[0], stPt[1] - 0.06 * S, stPt[2]);
            bodyPivot.add(stirrup);
        }
        riderSeatY = sMid.topY + 0.09 * S;
    } else {
        // Full Airship Skiff Deck (and Royal Pavilion extension)
        const deckBaseY = sMid.topY + 0.075 * S;
        riderSeatY = deckBaseY + L.deckH * 0.5 + 0.02 * S;
        riderSeatZ = -0.06 * S;

        // Twin conformed timber deck cradles embedding into dorsal pad
        for (const [idx, cz] of [0.30 * S, -0.26 * S].entries()) {
            const slice = torsoSpec.evalAtZ(cz);
            const cradle = makeMesh(`deck_cradle_${idx + 1}`, makeRoundedBox(L.deckW * 0.88, 0.14 * S, 0.13 * S, 0.022 * S), matWood);
            cradle.position.set(0, slice.topY + 0.025 * S, cz);
            bodyPivot.add(cradle);
        }

        // Main timber skiff deck hull
        const deckHull = markNamedPart(makeMesh('airship_skiff_deck', makeRoundedBox(L.deckW, L.deckH, L.deckL, 0.024 * S, { taper: 1.06 }), matWood));
        deckHull.position.set(0, deckBaseY, 0.04 * S);
        bodyPivot.add(deckHull);

        // Raised brass-trimmed bow prow + stern transom
        const bowProw = makeMesh('airship_bow_prow', makeRoundedBox(L.deckW * 0.72, L.railH * 0.92, 0.16 * S, 0.032 * S, { taper: 0.76 }), matWood);
        bowProw.position.set(0, deckBaseY + L.railH * 0.42, 0.04 * S + L.deckL * 0.48);
        bowProw.rotation.x = 0.24;
        bodyPivot.add(bowProw);

        const sternTransom = makeMesh('airship_stern_transom', makeRoundedBox(L.deckW * 0.94, L.railH * 1.15, 0.09 * S, 0.020 * S), matWood);
        sternTransom.position.set(0, deckBaseY + L.railH * 0.52, 0.04 * S - L.deckL * 0.48);
        bodyPivot.add(sternTransom);
        mountSurfaceDecal('decal_stern_heraldry', sternTransom, crestDecalMat, [L.deckW * 0.62, L.railH * 0.72], {
            face: '-z', surfaceOffset: 0.005 * S
        });

        // Side gunwale rails + brass stanchions
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railX = sgn * (L.deckW * 0.46);
            const railTopY = deckBaseY + L.railH;
            const railGeo = makeRoundedBox(0.048 * S, 0.042 * S, L.deckL * 0.94, 0.012 * S);
            const rail = makeMesh(`airship_rail_${tag}`, railGeo, matBrass);
            rail.position.set(railX, railTopY, 0.04 * S);
            bodyPivot.add(rail);
            railGeo.dispose();

            for (const [pIdx, pz] of [-0.36 * S, 0.04 * S, 0.40 * S].entries()) {
                makeStrutBetween(`deck_stanchion_${tag}_${pIdx + 1}`,
                    [railX, deckBaseY, pz], [railX, railTopY, pz],
                    0.018 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: bodyPivot }
                );
            }
        }

        // Helm Binnacle + Circular Compass Decal + Rotating Helm Wheel
        const binnacleZ = 0.34 * S;
        const rBinnacle = 0.072 * S;
        const binnacleGeo = makeLatheProfile([
            [0, 0], [rBinnacle * 1.15, 0], [rBinnacle * 0.95, 0.24 * S], [rBinnacle, 0.30 * S], [0, 0.30 * S]
        ], 12);
        const binnacle = makeMesh('airship_helm_binnacle', binnacleGeo, matBrass);
        binnacle.position.set(0, deckBaseY + L.deckH * 0.35, binnacleZ);
        bodyPivot.add(binnacle);
        binnacleGeo.dispose();

        mountSurfaceDecal('decal_helm_compass', binnacle, compassDecalMat, [rBinnacle * 1.72, rBinnacle * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', bodyPivot, [0, deckBaseY + 0.26 * S, binnacleZ - 0.085 * S], {
            role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
        }));
        const rWheel = 0.135 * S;
        const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.014 * S, 6, 16);
        helmPivot.add(makeMesh('helm_wheel_rim', wheelRimGeo, matWood));
        wheelRimGeo.dispose();
        const wheelHub = makeMesh('helm_wheel_hub', makeRoundedBox(0.044 * S, 0.044 * S, 0.068 * S, 0.012 * S), matBrass);
        helmPivot.add(wheelHub);
        for (let sp = 0; sp < 6; sp++) {
            const ang = (sp / 6) * Math.PI * 2;
            makeStrutBetween(`helm_spoke_${sp + 1}`,
                [0, 0, 0], [Math.cos(ang) * (rWheel + 0.038 * S), Math.sin(ang) * (rWheel + 0.038 * S), 0],
                0.009 * S, matBrass, { embed: 0.010 * S, radialSeg: 5, parent: helmPivot }
            );
        }

        // Twin Outrigger Brass Airship Propellers
        const rProp = 0.22 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pylonStart = [sgn * (L.deckW * 0.44), deckBaseY + 0.02 * S, -0.28 * S];
            const pylonEnd = [sgn * (L.deckW * 0.78), deckBaseY + 0.06 * S, -0.34 * S];
            makeStrutBetween(`prop_pylon_${side}`, pylonStart, pylonEnd, [0.032 * S, 0.024 * S], matIron, {
                embed: 0.025 * S, radialSeg: 8, parent: bodyPivot
            });

            const nacelleGeo = makeLatheProfile([
                [0, -0.14 * S], [0.056 * S, -0.10 * S], [0.066 * S, 0.04 * S], [0.044 * S, 0.14 * S], [0, 0.16 * S]
            ], 10);
            const nacelle = makeMesh(`prop_nacelle_${side}`, nacelleGeo, matBrass);
            nacelle.rotation.x = Math.PI * 0.5;
            nacelle.position.set(pylonEnd[0], pylonEnd[1], pylonEnd[2]);
            bodyPivot.add(nacelle);
            nacelleGeo.dispose();

            const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, bodyPivot, [pylonEnd[0], pylonEnd[1], pylonEnd[2] - 0.14 * S], {
                role: 'propeller_spin', order: 'XYZ', axes: ['z'],
                idleMotion: { spinRpm: 150, spinAxis: 'z' }
            }));
            const spinner = makeMesh(`prop_spinner_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matIron);
            propPivot.add(spinner);
            for (let b = 0; b < 4; b++) {
                const ba = (b / 4) * Math.PI * 2;
                const blade = makeMesh(`prop_blade_${side}_${b + 1}`, makeRoundedBox(0.052 * S, rProp, 0.012 * S, 0.005 * S), matBrass);
                blade.position.set(Math.cos(ba) * rProp * 0.5, Math.sin(ba) * rProp * 0.5, 0);
                blade.rotation.z = ba - Math.PI * 0.5;
                blade.rotation.y = 0.28;
                propPivot.add(blade);
            }
        }

        // Asymmetric Starboard Bow Navigation Lantern Boom
        const boomAnchor = [-L.deckW * 0.44, deckBaseY + L.railH, 0.42 * S];
        const boomTip = [-L.deckW * 0.68, deckBaseY + L.railH + 0.20 * S, 0.54 * S];
        makeStrutBetween('starboard_lantern_boom', boomAnchor, boomTip, 0.015 * S, matIron, {
            embed: 0.018 * S, radialSeg: 6, parent: bodyPivot
        });
        const lanternCage = makeMesh('starboard_lantern_cage', makeRoundedBox(0.088 * S, 0.12 * S, 0.088 * S, 0.018 * S), matBrass);
        lanternCage.position.set(boomTip[0], boomTip[1] - 0.07 * S, boomTip[2]);
        bodyPivot.add(lanternCage);
        const lanternCore = makeMesh('starboard_lantern_glow', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matGlow, false);
        lanternCore.position.set(boomTip[0], boomTip[1] - 0.07 * S, boomTip[2]);
        bodyPivot.add(lanternCore);

        // Royal Pavilion Canopy Extension
        if (L.hasPavilion) {
            const roofBaseY = deckBaseY + L.pavilionH;
            const postCoords = [
                [L.deckW * 0.42, 0.34 * S], [-L.deckW * 0.42, 0.34 * S],
                [L.deckW * 0.42, -0.34 * S], [-L.deckW * 0.42, -0.34 * S]
            ];
            for (const [idx, [px, pz]] of postCoords.entries()) {
                makeStrutBetween(`pavilion_column_${idx + 1}`,
                    [px, deckBaseY + 0.02 * S, pz], [px, roofBaseY + 0.04 * S, pz],
                    0.024 * S, matBrass, { embed: 0.020 * S, radialSeg: 8, parent: bodyPivot }
                );
            }
            const roofGeo = makeFlaredRoof(L.deckW * 1.18, 0.22 * S, L.deckL * 0.86, 0.036 * S, 0.045 * S, { ridgeAxis: 'z' });
            const roofMesh = makeMesh('royal_pavilion_canopy', roofGeo, matCloth);
            roofMesh.position.set(0, roofBaseY, 0.0 * S);
            bodyPivot.add(roofMesh);
            roofGeo.dispose();

            const ridgeBar = makeMesh('pavilion_ridge_trim', makeRoundedBox(0.056 * S, 0.056 * S, L.deckL * 0.84, 0.016 * S), matBrass);
            ridgeBar.position.set(0, roofBaseY + 0.22 * S, 0.0 * S);
            bodyPivot.add(ridgeBar);

            const finial = makeMesh('pavilion_astrolabe_finial', makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)), matGlow, false);
            finial.position.set(0, roofBaseY + 0.31 * S, 0.0 * S);
            bodyPivot.add(finial);
        }
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('rider_seat', bodyPivot, [0, riderSeatY, riderSeatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.24 * S, 0.14 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('reins_anchor', headPivot, [0, 0.08 * S, 0.24 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    if (L.hasSkiff) {
        addSocket('thruster_fx_l', bodyPivot, [L.deckW * 0.78, sMid.topY + 0.135 * S, -0.52 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        addSocket('thruster_fx_r', bodyPivot, [-L.deckW * 0.78, sMid.topY + 0.135 * S, -0.52 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    addAutoCollider(torsoMesh, { name: 'col_sky_whale_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_manta_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_manta_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const totalWingSpan = (sFront.rx * 0.78 + L.humerusLen + L.radiusLen + L.manusLen) * 2;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}