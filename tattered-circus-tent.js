// Asset: tattered_circus_tent | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi miniature diorama of a weathered big-top circus tent with alternating
// concave canopy stripes, parted entrance curtains, marquee bulbs, guy ropes, and skinned pennant.

export const meta = {
    id: 'tattered_circus_tent',
    name: 'Tattered Circus Tent',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'skinned_flag'],
    sceneTags: ['building', 'circus', 'tent', 'tattered', 'carnival', 'gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'faded_crimson', options: ['faded_crimson', 'midnight_carnival', 'ash_harlequin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentRadius: { type: 'number', group: 'proportion', default: 2.45, min: 2.05, max: 2.85, step: 0.2 },
        hasMarqueeAndProps: { type: 'boolean', group: 'structure', default: true },
        tatterLevel: { type: 'select', group: 'structure', default: 'weathered', options: ['intact', 'weathered', 'ruined'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Faded Big Top', values: { colorway: 'faded_crimson', accentColor: '', tentRadius: 2.45, hasMarqueeAndProps: true, tatterLevel: 'weathered', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sideshow', values: { colorway: 'ash_harlequin', accentColor: '', tentRadius: 2.05, hasMarqueeAndProps: false, tatterLevel: 'intact', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vintage Circus', values: { colorway: 'faded_crimson', accentColor: '#FF9E2C', tentRadius: 2.85, hasMarqueeAndProps: true, tatterLevel: 'weathered', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Carnival', values: { colorway: 'midnight_carnival', accentColor: '#FF9E2C', tentRadius: 2.45, hasMarqueeAndProps: true, tatterLevel: 'ruined', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruined Bare Tent', values: { colorway: 'midnight_carnival', accentColor: '#D4A24C', tentRadius: 2.65, hasMarqueeAndProps: false, tatterLevel: 'ruined', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_ticket_booth', 'vintage_carnival_wagon', 'abandoned_carousel_horse', 'wrought_iron_carnival_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['faded_crimson', 'midnight_carnival', 'ash_harlequin'], 'faded_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentRadius = clamp(options.tentRadius, 2.05, 2.85, 2.45);
    const hasMarqueeAndProps = options.hasMarqueeAndProps !== undefined ? Boolean(options.hasMarqueeAndProps) : true;
    const tatterLevel = pick(options.tatterLevel, ['intact', 'weathered', 'ruined'], 'weathered');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentRadius, hasMarqueeAndProps, tatterLevel, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        faded_crimson: {
            stripeA: '#9E343E', stripeB: '#DFD2B8', tatter: '#6A232B',
            wood: '#6A462B', ground: '#6C635A', grass: '#5A7A44',
            brass: '#C89B4B', glow: '#FF9E2C'
        },
        midnight_carnival: {
            stripeA: '#4E3568', stripeB: '#D4CCBD', tatter: '#322045',
            wood: '#563D2B', ground: '#59555B', grass: '#476348',
            brass: '#CFA254', glow: '#FF9E2C'
        },
        ash_harlequin: {
            stripeA: '#4A505A', stripeB: '#CFC7B8', tatter: '#31363E',
            wood: '#634A36', ground: '#67645F', grass: '#5C6F4D',
            brass: '#C29A52', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.faded_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWallVal = tentRadius * S;
    const plinthHVal = 0.24 * S;
    const wallHVal = 1.62 * S;
    const roofBaseYVal = plinthHVal + wallHVal - 0.08 * S;
    const roofHVal = (1.95 + (tentRadius - 2.05) * 0.35) * S;
    const roofTopYVal = roofBaseYVal + roofHVal;
    const mastTopYVal = roofTopYVal + 0.92 * S;

    const L = strictLayout({
        S,
        rPlinth: (tentRadius * 1.32) * S,
        plinthH: plinthHVal,
        rRing: (tentRadius * 1.05) * S,
        ringH: 0.07 * S,
        rWall: rWallVal,
        wallH: wallHVal,
        wallBaseY: plinthHVal - 0.015 * S,
        rRoofBase: (tentRadius + 0.24) * S,
        rCrown: 0.26 * S,
        roofBaseY: roofBaseYVal,
        roofH: roofHVal,
        roofTopY: roofTopYVal,
        rMast: 0.095 * S,
        mastTopY: mastTopYVal,
        rStakeRing: (tentRadius * 1.22) * S,
        rBulb: 0.052 * S,
        weatherStrength: tatterLevel === 'ruined' ? 1.0 : (tatterLevel === 'weathered' ? 0.55 : 0.0)
    });

    const weatherOpt = roleProfile.weatheringPreset || 'subtle';
    const matStripeA = makeMat('mat_tent_stripe_a', 'primary_surface', {
        color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: weatherOpt
    });
    const matStripeB = makeMat('mat_tent_stripe_b', 'cloth_accent', {
        color: pal.stripeB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: weatherOpt
    });
    const matTatter = makeMat('mat_tent_tatter', 'cloth_accent', {
        color: pal.tatter, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide, weathering: weatherOpt
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: weatherOpt
    });
    const matGround = makeMat('mat_tent_ground', 'stone_mineral', {
        color: pal.ground, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: weatherOpt
    });
    const matGrass = makeMat('mat_tent_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A404A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matInterior = makeMat('mat_tent_interior', 'secondary_trim', {
        color: '#1E1820', roughness: 0.92, metalness: 0.02
    });
    const matBulb = makeMat('mat_tent_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const bannerDecalMat = makeCanvasDecal('mat_tent_marquee_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#26181E';
        ctx2d.fillRect(0, 0, w, h);
        const stripes = 12;
        for (let i = 0; i < stripes; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? pal.stripeA : '#2E1E26';
            ctx2d.fillRect((w / stripes) * i, 0, w / stripes + 1, h);
        }
        ctx2d.fillStyle = 'rgba(28, 18, 22, 0.72)';
        ctx2d.fillRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = pal.stripeB;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);

        ctx2d.fillStyle = pal.brass;
        for (const sx of [68, w - 68]) {
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.stripeA;
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 8, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.brass;
        }

        ctx2d.fillStyle = '#F5E7C6';
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CIRCUS', w * 0.5, h * 0.44, w - 180);

        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('BIG TOP', w * 0.5, h * 0.74, w - 200);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.faded_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_stripe_a) matByName.mat_tent_stripe_a.color.set(p.stripeA);
        if (matByName.mat_tent_stripe_b) matByName.mat_tent_stripe_b.color.set(p.stripeB);
        if (matByName.mat_tent_tatter) matByName.mat_tent_tatter.color.set(p.tatter);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_ground) matByName.mat_tent_ground.color.set(p.ground);
        if (matByName.mat_tent_grass) matByName.mat_tent_grass.color.set(p.grass);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_bulb) {
            matByName.mat_tent_bulb.color.set(g);
            setDayEmissive(matByName.mat_tent_bulb, g, 0.18);
            setNightEmissive(matByName.mat_tent_bulb, g, 1.55);
        }
    });

    // 1. Sculpted Circular Diorama Plinth & Sawdust Ring Collar
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.99, L.plinthH * 0.78],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('tent_diorama_plinth', makeLatheProfile(plinthProfile, lodSeg(24, 16)), matGround));
    animGroup.add(plinthMesh);

    const ringProfile = [
        [0, 0],
        [L.rRing, 0],
        [L.rRing * 0.985, L.ringH * 0.75],
        [L.rRing * 0.94, L.ringH],
        [0, L.ringH]
    ];
    const sawdustRing = makeMesh('tent_sawdust_ring', makeLatheProfile(ringProfile, lodSeg(24, 16)), matWood);
    sawdustRing.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(sawdustRing);

    // 2. Dark Shadowed Recessed Interior Core (visible through parted front entrance)
    const coreProfile = [
        [0, 0],
        [L.rWall * 0.86, 0],
        [L.rWall * 0.82, L.wallH * 0.96],
        [0, L.wallH * 0.96]
    ];
    const interiorCore = makeMesh('tent_interior_core', makeLatheProfile(coreProfile, lodSeg(18, 12)), matInterior);
    interiorCore.position.set(0, L.wallBaseY + 0.02 * S, 0);
    animGroup.add(interiorCore);

    // 3. Striped Tent Perimeter Walls, Poles & Scalloped Valance
    const panelCount = 12;
    const arcStep = (Math.PI * 2) / panelCount;
    const panelChordW = 2 * L.rWall * Math.sin(arcStep * 0.5) * 0.94;
    const wallPanelGeo = makeRoundedBox(panelChordW, L.wallH, 0.10 * S, 0.028 * S, 2, 2.4, 0.95);
    const poleGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.048 * S, L.wallH + 0.14 * S],
        [0.068 * S, L.wallH + 0.16 * S], [0.052 * S, L.wallH + 0.22 * S], [0, L.wallH + 0.24 * S]
    ], lodSeg(10, 6));
    const valanceGeo = makeRoundedBox(panelChordW * 1.04, 0.28 * S, 0.08 * S, 0.03 * S, 2, 2.35, 0.92);

    for (let i = 0; i < panelCount; i++) {
        const ang = i * arcStep;
        const poleAng = ang + arcStep * 0.5;
        const isFrontEntry = i === 0;

        // Perimeter Wooden Tent Pole
        const px = Math.sin(poleAng) * (L.rWall + 0.03 * S);
        const pz = Math.cos(poleAng) * (L.rWall + 0.03 * S);
        const pole = makeMesh(`tent_wall_pole_${i + 1}`, poleGeo, matWood);
        pole.position.set(px, L.wallBaseY, pz);
        if (L.weatherStrength > 0.1) {
            pole.rotation.z = (rand() - 0.5) * 0.05 * L.weatherStrength;
            pole.rotation.x = (rand() - 0.5) * 0.05 * L.weatherStrength;
        }
        animGroup.add(pole);

        // Scalloped Eaves Valance Fringe
        const vx = Math.sin(ang) * (L.rRoofBase - 0.04 * S);
        const vz = Math.cos(ang) * (L.rRoofBase - 0.04 * S);
        const valMat = i % 2 === 0 ? matStripeA : matStripeB;
        const valance = makeMesh(`tent_eaves_valance_${i + 1}`, valanceGeo, valMat);
        valance.position.set(vx, L.roofBaseY - 0.06 * S, vz);
        valance.rotation.y = ang;
        if (L.weatherStrength > 0.1) {
            valance.rotation.z = (rand() - 0.5) * 0.09 * L.weatherStrength;
        }
        animGroup.add(valance);

        if (isFrontEntry) continue;

        // Skip one wall panel partially in ruined mode to expose torn framing
        const isTornBay = tatterLevel === 'ruined' && (i === 3 || i === 9);
        const wx = Math.sin(ang) * L.rWall;
        const wz = Math.cos(ang) * L.rWall;
        const pMat = i % 2 === 0 ? matStripeA : matStripeB;
        const panel = makeMesh(`tent_wall_panel_${i + 1}`, wallPanelGeo, pMat);
        panel.position.set(wx, L.wallBaseY + L.wallH * 0.5 - (isTornBay ? 0.16 * S : 0), wz);
        panel.rotation.y = ang;
        if (isTornBay) {
            panel.rotation.z = (i === 3 ? 0.08 : -0.07);
            panel.scale.set(1, 0.78, 1);
        } else if (L.weatherStrength > 0.1) {
            panel.rotation.x = (rand() - 0.5) * 0.04 * L.weatherStrength;
        }
        animGroup.add(panel);
    }
    wallPanelGeo.dispose();
    poleGeo.dispose();
    valanceGeo.dispose();

    // 4. Parted Front Entrance Curtains (+Z) & Timber Threshold Step
    const stepMesh = makeMesh('tent_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.12 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matWood);
    stepMesh.position.set(0, L.plinthH + 0.04 * S, L.rWall + 0.12 * S);
    animGroup.add(stepMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drapePts = [
            [sgn * 0.12 * S, L.roofBaseY - 0.02 * S, L.rWall + 0.04 * S],
            [sgn * 0.36 * S, L.wallBaseY + L.wallH * 0.66, L.rWall + 0.12 * S],
            [sgn * 0.54 * S, L.wallBaseY + L.wallH * 0.36, L.rWall + 0.14 * S],
            [sgn * 0.48 * S, L.wallBaseY + 0.06 * S, L.rWall + 0.08 * S]
        ];
        const curtainGeo = makeTaperedTube(drapePts, [0.16 * S, 0.13 * S, 0.09 * S, 0.15 * S], 12, 8, {
            profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1]
        });
        const curtain = markNamedPart(makeMesh(`tent_entry_curtain_${tag}`, curtainGeo, sgn > 0 ? matStripeA : matTatter));
        animGroup.add(curtain);

        const tieRing = makeMesh(`tent_curtain_tie_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.16 * S, 0.025 * S, 1, 2.5), matBrass);
        tieRing.position.set(sgn * 0.52 * S, L.wallBaseY + L.wallH * 0.36, L.rWall + 0.14 * S);
        animGroup.add(tieRing);
    }

    // 5. Concave Sweeping Big-Top Canopy (Watertight Base + 6 Proud Alternating Crimson Gores + Seam Ribs)
    const evalRoofR = (u) => {
        const sag = Math.pow(1 - u, 1.55);
        return L.rCrown + (L.rRoofBase - L.rCrown) * sag;
    };
    const evalRoofY = (u) => L.roofBaseY + u * L.roofH;

    const canopyLathePts = [[0, L.roofBaseY - 0.04 * S], [L.rRoofBase, L.roofBaseY - 0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        canopyLathePts.push([evalRoofR(u), evalRoofY(u)]);
    }
    canopyLathePts.push([0, L.roofTopY + 0.02 * S]);
    const canopyBaseMesh = markNamedPart(makeMesh('tent_canopy_base', makeLatheProfile(canopyLathePts, lodSeg(24, 16)), matStripeB));
    animGroup.add(canopyBaseMesh);

    // 6 Sculpted Alternating Crimson Canopy Gores (stepped proud of base to eliminate Z-fighting)
    const gorePath = [];
    const goreStations = [];
    const goreSteps = 8;
    for (let k = 0; k <= goreSteps; k++) {
        const u = k / goreSteps;
        const r = evalRoofR(u) + 0.018 * S;
        const y = evalRoofY(u) + 0.012 * S;
        gorePath.push([0, y, r]);
        const halfArcW = Math.max(0.05 * S, r * (Math.PI / 6) * 0.50);
        goreStations.push({
            t: u,
            profile: 'd_trim',
            scaleX: halfArcW,
            scaleY: 0.032 * S
        });
    }
    const goreGeo = makeLoftSurface(gorePath, goreStations, {
        tubularSeg: lodSeg(14, 10), radialSeg: 8,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    for (let g = 0; g < 6; g++) {
        const gore = makeMesh(`tent_canopy_gore_${g + 1}`, goreGeo, matStripeA);
        gore.rotation.y = g * (Math.PI / 3);
        animGroup.add(gore);
    }
    goreGeo.dispose();

    // 12 Radial Rope Ridge Seams hugging the concave roof profile
    const seamPts = [];
    for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        seamPts.push([0, evalRoofY(u) + 0.026 * S, evalRoofR(u) + 0.032 * S]);
    }
    const seamGeo = makeTaperedTube(seamPts, [0.030 * S, 0.024 * S, 0.018 * S], 10, 6);
    for (let s = 0; s < 12; s++) {
        const seam = makeMesh(`tent_canopy_seam_${s + 1}`, seamGeo, matWood);
        seam.rotation.y = s * (Math.PI / 6) + Math.PI / 12;
        animGroup.add(seam);
    }
    seamGeo.dispose();

    // 6. Tattered Canvas Flaps & Roof Patches (weathered / ruined structure knob)
    if (tatterLevel !== 'intact') {
        const tatterAngles = tatterLevel === 'ruined'
            ? [0.52, 1.48, 2.35, 3.42, 4.45, 5.48]
            : [0.65, 2.45, 4.35];
        for (const [ti, ang] of tatterAngles.entries()) {
            const stripW = (0.34 + (ti % 2) * 0.12) * S;
            const stripH = (tatterLevel === 'ruined' ? 0.62 : 0.42) * S;
            const tatterGeo = makeSubdividedSheet(stripW, stripH, 0.016 * S, {
                segX: 4, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.35,
                curveZ: 0.12 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
            });
            const tatterMesh = makeMesh(`tent_tatter_flap_${ti + 1}`, tatterGeo, ti % 2 === 0 ? matTatter : matStripeA);
            tatterMesh.receiveShadow = false;
            const tx = Math.sin(ang) * (L.rRoofBase + 0.02 * S);
            const tz = Math.cos(ang) * (L.rRoofBase + 0.02 * S);
            tatterMesh.position.set(tx, L.roofBaseY - 0.08 * S, tz);
            tatterMesh.rotation.set(0.18, ang, (ti % 2 === 0 ? 0.14 : -0.12));
            animGroup.add(tatterMesh);
        }

        // Stitched Canopy Patch on Upper Roof Slope
        const patchAng = 0.82;
        const patchU = 0.44;
        const patchR = evalRoofR(patchU) + 0.048 * S;
        const patchY = evalRoofY(patchU) + 0.02 * S;
        const patchMesh = makeMesh('tent_roof_patch_1', makeRoundedBox(0.56 * S, 0.42 * S, 0.045 * S, 0.015 * S, 1, 2.5), matTatter);
        patchMesh.position.set(Math.sin(patchAng) * patchR, patchY, Math.cos(patchAng) * patchR);
        patchMesh.rotation.set(-0.62, patchAng, 0.12);
        animGroup.add(patchMesh);
    }

    // 7. Crown Collar, King-Pole Finial & Skinned Tattered Pennant Flag
    const crownProfile = [
        [0, 0], [L.rCrown + 0.12 * S, 0], [L.rCrown + 0.08 * S, 0.14 * S],
        [L.rCrown - 0.04 * S, 0.20 * S], [0, 0.20 * S]
    ];
    const crownCollar = markNamedPart(makeMesh('tent_crown_collar', makeLatheProfile(crownProfile, lodSeg(16, 10)), matBrass));
    crownCollar.position.set(0, L.roofTopY - 0.04 * S, 0);
    animGroup.add(crownCollar);

    const mastPivot = mountPivotAtLocal('mast_top_pivot', animGroup, [0, L.roofTopY, 0]);
    const mastOffset = makeOffsetGroup(mastPivot, 'mast_top_offset', {
        rot: tatterLevel === 'ruined' ? [0.06, 0, -0.14] : [0, 0, 0]
    });
    const mastGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rMast, -0.12 * S], [L.rMast * 0.72, 0.72 * S],
        [L.rMast * 1.25, 0.78 * S], [L.rMast * 1.35, 0.86 * S],
        [L.rMast * 0.45, 0.94 * S], [0, 1.04 * S]
    ], lodSeg(12, 8));
    const mastFinial = markNamedPart(makeMesh('tent_king_pole_finial', mastGeo, matBrass));
    mastOffset.add(mastFinial);

    const flagPivot = mountPivotAtLocal('flag_pivot', mastOffset, [L.rMast * 0.55, 0.64 * S, 0], {
        role: 'flag_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
        limitsDeg: { y: [-30, 30], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 14, swayHz: 0.9 }
    });
    const flagLen = 1.05 * S;
    const flagGeo = makeSubdividedSheet(flagLen, 0.34 * S, 0.016 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
        curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: true
    });
    // Shift flag geometry so root sits at x = 0 and extends along +X
    flagGeo.translate(flagLen * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('tent_pennant_flag', flagGeo, matTatter, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);

    // 8. Guy Ropes & Driven Wooden Tent Stakes (strictly clamped inside plinth)
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.056 * S, 0.28 * S], [0.040 * S, 0.34 * S], [0, 0.36 * S]
    ], 8);
    const rStakeClamped = Math.min(L.rStakeRing, L.rPlinth - 0.18 * S);
    for (let k = 0; k < 8; k++) {
        const ang = (k + 0.5) * (Math.PI * 2 / 8);
        if (Math.abs(Math.sin(ang)) < 0.35 && Math.cos(ang) > 0.7) continue; // Keep front walkway clear
        const sx = Math.sin(ang) * rStakeClamped;
        const sz = Math.cos(ang) * rStakeClamped;
        const isSnapped = tatterLevel === 'ruined' && k === 2;

        const stake = makeMesh(`tent_guy_stake_${k + 1}`, stakeGeo, matWood);
        stake.position.set(sx, L.plinthH - 0.04 * S, sz);
        stake.rotation.set(Math.cos(ang) * (isSnapped ? 0.58 : 0.24), 0, -Math.sin(ang) * (isSnapped ? 0.58 : 0.24));
        animGroup.add(stake);

        if (!isSnapped) {
            const ex = Math.sin(ang) * (L.rRoofBase - 0.06 * S);
            const ez = Math.cos(ang) * (L.rRoofBase - 0.06 * S);
            makeStrutBetween(`tent_guy_rope_${k + 1}`, [ex, L.roofBaseY - 0.02 * S, ez], [sx, L.plinthH + 0.22 * S, sz], 0.015 * S, matStripeB, {
                parent: animGroup, embed: 0.02 * S, radialSeg: 6
            });
        }
    }
    stakeGeo.dispose();

    // 9. Optional Marquee Entrance Arch, Glowing Bulbs & Asymmetric Carnival Props
    if (hasMarqueeAndProps) {
        const archZ = Math.min(L.rWall + 0.42 * S, L.rPlinth - 0.24 * S);
        const archHalfW = 0.86 * S;
        const archH = 2.18 * S;
        const archPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, archH, 0.16 * S, 0.03 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`marquee_post_${sgn > 0 ? 'l' : 'r'}`, archPostGeo, matWood);
            post.position.set(sgn * archHalfW, L.plinthH + archH * 0.5 - 0.02 * S, archZ);
            animGroup.add(post);
        }
        archPostGeo.dispose();

        const signBoard = markNamedPart(makeMesh('marquee_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(2.08 * S, 0.72 * S, 0.16 * S, 0.04 * S, 2, 2.45)), matWood));
        signBoard.position.set(0, L.plinthH + archH + 0.18 * S, archZ);
        if (tatterLevel === 'ruined') signBoard.rotation.z = -0.07;
        animGroup.add(signBoard);

        const signTrimTop = makeMesh('marquee_trim_top', makeRoundedBox(2.16 * S, 0.09 * S, 0.20 * S, 0.025 * S, 1, 2.5), matBrass);
        signTrimTop.position.set(0, 0.37 * S, 0);
        signBoard.add(signTrimTop);

        mountSurfaceDecal('marquee_banner_decal', signBoard, bannerDecalMat, [1.86 * S, 0.56 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: signBoard
        });

        // 5 Marquee Carnival Bulbs along top rim of signboard
        const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 8, hSeg: 6, amp: 0.02 });
        for (let b = -2; b <= 2; b++) {
            const bulb = makeMesh(`marquee_bulb_${b + 3}`, bulbGeo, matBulb, false);
            bulb.position.set(b * 0.42 * S, 0.44 * S, 0.04 * S);
            signBoard.add(bulb);
        }
        bulbGeo.dispose();

        // Asymmetric Right-Front Prop Cluster: Ticket Barrel + Crooked Iron Lantern Post
        const propAng = -0.78;
        const propR = Math.min(L.rWall + 0.54 * S, L.rPlinth - 0.38 * S);
        const bx = Math.sin(propAng) * propR;
        const bz = Math.cos(propAng) * propR;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.27 * S, 0.32 * S], [0.22 * S, 0.64 * S], [0, 0.64 * S]
        ], lodSeg(12, 8));
        const barrel = markNamedPart(makeMesh('carnival_prop_barrel', barrelGeo, matWood));
        barrel.position.set(bx, L.plinthH - 0.015 * S, bz);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([
            [0.24 * S, 0], [0.275 * S, 0], [0.275 * S, 0.055 * S], [0.24 * S, 0.055 * S]
        ], lodSeg(12, 8));
        for (const hy of [0.16 * S, 0.46 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(bx, L.plinthH + hy, bz);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Lantern Crook Post beside Barrel
        const lx = bx - 0.24 * S;
        const lz = bz + 0.16 * S;
        makeStrutBetween('lantern_post_shaft', [lx, L.plinthH - 0.02 * S, lz], [lx, L.plinthH + 1.48 * S, lz], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_post_arm', [lx, L.plinthH + 1.46 * S, lz], [lx + 0.26 * S, L.plinthH + 1.46 * S, lz + 0.08 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_hang_chain', [lx + 0.24 * S, L.plinthH + 1.46 * S, lz + 0.07 * S], [lx + 0.24 * S, L.plinthH + 1.24 * S, lz + 0.07 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('carnival_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
        lanternCap.position.set(lx + 0.24 * S, L.plinthH + 1.18 * S, lz + 0.07 * S);
        const lanternCore = makeMesh('carnival_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBulb, false);
        lanternCore.position.set(lx + 0.24 * S, L.plinthH + 1.09 * S, lz + 0.07 * S);
        animGroup.add(lanternCap, lanternCore);

        // Asymmetric Left-Rear Detail: Rolled Spare Canvas & Dry Turf Bushes (polishes back_34 & top_down)
        const rearAng = 2.48;
        const rearR = Math.min(L.rWall + 0.42 * S, L.rPlinth - 0.34 * S);
        const rx = Math.sin(rearAng) * rearR;
        const rz = Math.cos(rearAng) * rearR;
        const rollGeo = makeLatheProfile([[0, -0.44 * S], [0.14 * S, -0.44 * S], [0.15 * S, 0.44 * S], [0, 0.44 * S]], 10);
        const spareRoll = makeMesh('tent_spare_canvas_roll', rollGeo, matStripeB);
        spareRoll.position.set(rx, L.plinthH + 0.12 * S, rz);
        spareRoll.rotation.set(0, rearAng + 0.4, Math.PI * 0.5);
        animGroup.add(spareRoll);
    }

    // Grounded Dry Turf Shrub Clusters around Plinth Perimeter
    const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    for (const [si, sang] of [[1, 0.95], [2, -1.65], [3, 2.95]]) {
        const sr = L.rPlinth - 0.32 * S;
        const shrub = makeMesh(`tent_plinth_shrub_${si}`, shrubGeo, matGrass);
        shrub.position.set(Math.sin(sang) * sr, L.plinthH + 0.10 * S, Math.cos(sang) * sr);
        shrub.rotation.y = sang;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 10. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rWall + 0.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.mastTopY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.plinthH, 0.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(plinthMesh, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_tent_structure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + (L.wallH + L.roofH) * 0.5, 0],
        halfExtents: [L.rRoofBase * 0.92, (L.wallH + L.roofH) * 0.5, L.rRoofBase * 0.92],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}