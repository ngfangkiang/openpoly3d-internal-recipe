// Asset: maracas_wooden_pair | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted wooden maracas pair with turned gourds, painted folk bands, leather grip wraps,
// optional braided wrist cords, and an artisan felt-lined display cradle.

export const meta = {
    id: 'maracas_wooden_pair',
    name: 'Maracas Wooden Pair',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'percussion_prop', 'handheld_pair'],
    sceneTags: ['maracas', 'percussion', 'music', 'instrument', 'wood', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiesta_walnut', options: ['fiesta_walnut', 'natural_maple', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bulbSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.10 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasWristCords: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fiesta Walnut Pair', values: { colorway: 'fiesta_walnut', accentColor: '', bulbSize: 1.0, hasDisplayStand: true, hasWristCords: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tabletop Maple Pair', values: { colorway: 'natural_maple', accentColor: '', bulbSize: 0.85, hasDisplayStand: false, hasWristCords: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Concert Ebony Set', values: { colorway: 'ebony_gold', accentColor: '', bulbSize: 1.20, hasDisplayStand: true, hasWristCords: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Spotlight Mode', values: { colorway: 'fiesta_walnut', accentColor: '#FF9E2C', bulbSize: 1.10, hasDisplayStand: true, hasWristCords: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Loose Tassel Pair', values: { colorway: 'natural_maple', accentColor: '#00E5FF', bulbSize: 0.95, hasDisplayStand: false, hasWristCords: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bongo_drums_stand', 'acoustic_guitar_rack', 'stage_tambourine_pair', 'wooden_cajon_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fiesta_walnut', 'natural_maple', 'ebony_gold'], 'fiesta_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bulbSize = clamp(options.bulbSize, 0.82, 1.22, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasWristCords = options.hasWristCords !== undefined ? Boolean(options.hasWristCords) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bulbSize, hasDisplayStand, hasWristCords, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fiesta_walnut: {
            wood: '#8C5630', standWood: '#5D381F', stripeA: '#C93B4B', stripeB: '#28968C',
            leather: '#5A3A22', felt: '#7A232E', hardware: '#D4A24C', rubber: '#2C3138',
            glow: '#FF9E2C', plaqueBg: '#3D2414', plaqueInk: '#F6DCA4'
        },
        natural_maple: {
            wood: '#D6A96E', standWood: '#8A5B34', stripeA: '#D45B38', stripeB: '#3B8C5A',
            leather: '#6E4726', felt: '#2E5B43', hardware: '#B8C4D0', rubber: '#363C45',
            glow: '#FFE28A', plaqueBg: '#47301C', plaqueInk: '#FFF4DC'
        },
        ebony_gold: {
            wood: '#3E2B24', standWood: '#291D19', stripeA: '#2F6FD6', stripeB: '#E04A3F',
            leather: '#4B3224', felt: '#1F3A68', hardware: '#E2B254', rubber: '#22262C',
            glow: '#00E5FF', plaqueBg: '#1E1614', plaqueInk: '#F2CA74'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fiesta_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const handleLen = 0.145 * S;
    const bulbStartY = 0.150 * S;
    const bulbH = 0.155 * S * bulbSize;
    const rBulb = 0.052 * S * bulbSize;
    const footH = 0.012 * S;
    const standH = 0.036 * S;
    const plinthTopY = footH + standH - 0.003 * S;

    const L = strictLayout({
        S,
        bulbSize,
        handleLen,
        bulbStartY,
        bulbH,
        rBulb,
        rPommel: 0.0195 * S,
        rHandleMid: 0.0150 * S,
        rNeck: 0.0135 * S,
        rCollar: 0.0210 * S,
        collarY: 0.148 * S,
        bulbCenterY: bulbStartY + bulbH * 0.54,
        bulbTopY: bulbStartY + bulbH,
        footH,
        standW: 0.36 * S,
        standH,
        standD: 0.16 * S,
        plinthTopY,
        plaqueW: 0.115 * S,
        plaqueH: 0.024 * S,
        tiltZRad: 0.42
    });

    const matWood = makeMat('mat_maraca_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.64, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStripeA = makeMat('mat_lacquer_primary', 'primary_surface', {
        color: pal.stripeA, roughness: 0.40, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.30
    });
    const matStripeB = makeMat('mat_lacquer_secondary', 'secondary_trim', {
        color: pal.stripeB, roughness: 0.44, metalness: 0.04, clearcoat: 0.20, clearcoatRoughness: 0.34
    });
    const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_inlay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = Math.max(3, Math.round(h * 0.06));
        ctx.strokeRect(10, 8, w - 20, h - 16);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MARACAS · PAIR', w * 0.5, h * 0.52, w - 42);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    const matRearBadgeDecal = makeCanvasDecal('mat_rear_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.plaqueBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RHYTHM', cx, cy - 16, w * 0.68);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('ARTISAN', cx, cy + 32, w * 0.60);
    }, { size: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiesta_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maraca_wood) matByName.mat_maraca_wood.color.set(p.wood);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_lacquer_primary) matByName.mat_lacquer_primary.color.set(p.stripeA);
        if (matByName.mat_lacquer_secondary) matByName.mat_lacquer_secondary.color.set(p.stripeB);
        if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
        if (matByName.mat_inlay_glow) {
            matByName.mat_inlay_glow.color.set(g);
            setDayEmissive(matByName.mat_inlay_glow, g, 0.18);
            setNightEmissive(matByName.mat_inlay_glow, g, 1.45);
        }
    });

    const evalBulbRadiusAtFrac = (u) => {
        const clamped = Math.max(0, Math.min(1, u));
        if (clamped < 0.08) {
            const t = clamped / 0.08;
            return L.rNeck + (L.rBulb * 0.44 - L.rNeck) * Math.sin(t * Math.PI * 0.5);
        }
        const phase = (clamped - 0.08) / 0.92;
        const arch = Math.sin(phase * Math.PI);
        const fullness = 0.88 + 0.16 * Math.sin(phase * Math.PI * 0.85);
        return Math.max(0.002 * S, L.rBulb * Math.pow(arch, 0.72) * fullness);
    };

    const bulbProfile = [[0, L.bulbStartY]];
    const bulbSteps = 16;
    for (let i = 0; i <= bulbSteps; i++) {
        const u = i / bulbSteps;
        bulbProfile.push([evalBulbRadiusAtFrac(u), L.bulbStartY + u * L.bulbH]);
    }
    bulbProfile.push([0, L.bulbTopY]);
    const bulbGeo = makeLatheProfile(bulbProfile, 22);

    const makeBandGeo = (u0, u1, proudOffset) => {
        const pts = [];
        const segs = 6;
        pts.push([Math.max(0.004 * S, evalBulbRadiusAtFrac(u0) - 0.002 * S), L.bulbStartY + u0 * L.bulbH]);
        for (let i = 0; i <= segs; i++) {
            const u = u0 + (u1 - u0) * (i / segs);
            const lip = (i === 0 || i === segs) ? proudOffset * 0.65 : proudOffset;
            pts.push([evalBulbRadiusAtFrac(u) + lip, L.bulbStartY + u * L.bulbH]);
        }
        pts.push([Math.max(0.004 * S, evalBulbRadiusAtFrac(u1) - 0.002 * S), L.bulbStartY + u1 * L.bulbH]);
        return makeLatheProfile(pts, 22);
    };
    const bandLowGeo = makeBandGeo(0.24, 0.36, 0.0028 * S);
    const bandMidGeo = makeBandGeo(0.45, 0.61, 0.0036 * S);
    const bandUpGeo = makeBandGeo(0.68, 0.78, 0.0028 * S);

    const crownGeo = makeLatheProfile([
        [0, L.bulbTopY - 0.006 * S],
        [0.015 * S, L.bulbTopY - 0.004 * S],
        [0.017 * S, L.bulbTopY + 0.003 * S],
        [0.011 * S, L.bulbTopY + 0.009 * S],
        [0, L.bulbTopY + 0.011 * S]
    ], 14);

    const collarGeo = makeLatheProfile([
        [0, L.collarY - 0.016 * S],
        [L.rNeck * 1.12, L.collarY - 0.015 * S],
        [L.rCollar, L.collarY - 0.006 * S],
        [L.rCollar * 1.06, L.collarY + 0.003 * S],
        [L.rCollar * 0.96, L.collarY + 0.012 * S],
        [L.rNeck * 1.25, L.collarY + 0.018 * S],
        [0, L.collarY + 0.019 * S]
    ], 16);

    const handleGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rPommel * 0.88, 0.008 * S],
        [L.rPommel, 0.022 * S],
        [L.rHandleMid * 1.08, 0.048 * S],
        [L.rHandleMid, 0.088 * S],
        [L.rNeck * 1.04, 0.125 * S],
        [L.rNeck, L.handleLen + 0.012 * S],
        [0, L.handleLen + 0.014 * S]
    ], 16);

    const pommelCapGeo = makeLatheProfile([
        [0, 0],
        [L.rPommel * 0.72, 0.001 * S],
        [L.rPommel * 1.05, 0.008 * S],
        [L.rPommel * 1.02, 0.018 * S],
        [L.rPommel * 0.85, 0.021 * S],
        [0, 0.021 * S]
    ], 16);

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const t = clamp((y - 0.032 * S) / (0.086 * S), 0, 1, 0.5);
            return L.rHandleMid * (1.06 - 0.08 * t);
        },
        0.034 * S, 0.118 * S,
        { turns: 4.5, samples: 44, thickness: 0.0028 * S, width: 0.012 * S, embed: 0.0012 * S, profile: 'strap' }
    );

    const studGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    const beadGeo = makeLatheProfile([
        [0, -0.007 * S], [0.006 * S, -0.005 * S], [0.0085 * S, 0], [0.006 * S, 0.005 * S], [0, 0.007 * S]
    ], 10);
    const tasselGeo = makeLatheProfile([
        [0, -0.028 * S], [0.010 * S, -0.027 * S], [0.0075 * S, -0.012 * S], [0.0045 * S, 0], [0, 0.002 * S]
    ], 10);

    const collarWorldPositions = {};
    const pommelWorldPositions = {};
    const maracaRestAngle = Math.atan2(L.rBulb - L.rPommel, L.bulbCenterY);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isLeft = sgn > 0;
        const microTilt = (rand() - 0.5) * 0.04;

        let pivotPos, offsetRot;
        if (hasDisplayStand) {
            pivotPos = [sgn * 0.040 * S, L.plinthTopY + 0.010 * S, sgn * 0.008 * S];
            const rotX = sgn * 0.055 + microTilt;
            const rotZ = -sgn * L.tiltZRad;
            offsetRot = [rotX, sgn * 0.08, rotZ];
        } else {
            const restX = sgn * (L.rBulb + 0.042 * S);
            const restZ = -0.10 * S + sgn * 0.016 * S;
            pivotPos = [restX, L.rPommel, restZ];
            offsetRot = [Math.PI * 0.5 - maracaRestAngle, sgn * 0.34 + microTilt, 0];
        }

        const mPivot = markNamedPart(mountPivotAtLocal(`maraca_${tag}_pivot`, animGroup, pivotPos));
        const mOff = makeOffsetGroup(mPivot, `maraca_${tag}_offset`, { rot: offsetRot });

        const euler = new THREE.Euler(offsetRot[0], offsetRot[1], offsetRot[2], 'XYZ');
        const collarLocalVec = new THREE.Vector3(0, L.collarY, 0).applyEuler(euler);
        collarWorldPositions[tag] = [
            pivotPos[0] + collarLocalVec.x,
            pivotPos[1] + collarLocalVec.y,
            pivotPos[2] + collarLocalVec.z
        ];
        pommelWorldPositions[tag] = [...pivotPos];

        const primaryBandMat = isLeft ? matStripeA : matStripeB;
        const secondaryBandMat = isLeft ? matStripeB : matStripeA;

        const bulb = markNamedPart(makeMesh(`maraca_${tag}_bulb`, bulbGeo, matWood));
        const bandLow = makeMesh(`maraca_${tag}_band_low`, bandLowGeo, secondaryBandMat);
        const bandMid = makeMesh(`maraca_${tag}_band_mid`, bandMidGeo, primaryBandMat);
        const bandUp = makeMesh(`maraca_${tag}_band_up`, bandUpGeo, secondaryBandMat);
        const crown = makeMesh(`maraca_${tag}_crown_cap`, crownGeo, matBrass);
        const collar = markNamedPart(makeMesh(`maraca_${tag}_collar`, collarGeo, matBrass));
        const handle = markNamedPart(makeMesh(`maraca_${tag}_handle`, handleGeo, matWood));
        const gripWrap = makeMesh(`maraca_${tag}_grip_wrap`, gripWrapGeo, matLeather);
        const pommelCap = makeMesh(`maraca_${tag}_pommel_cap`, pommelCapGeo, matBrass);
        mOff.add(bulb, bandLow, bandMid, bandUp, crown, collar, handle, gripWrap, pommelCap);

        const rEquator = evalBulbRadiusAtFrac(0.53) + 0.0032 * S;
        const yEquator = L.bulbStartY + 0.53 * L.bulbH;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + (isLeft ? 0 : Math.PI * 0.25);
            const stud = makeMesh(`maraca_${tag}_inlay_${i + 1}`, studGeo, matGlow, false);
            stud.position.set(Math.cos(ang) * rEquator, yEquator, Math.sin(ang) * rEquator);
            mOff.add(stud);
        }

        if (hasWristCords) {
            const eyePts = [];
            const rEye = 0.0075 * S;
            for (let i = 0; i < 10; i++) {
                const a = (i / 10) * Math.PI * 2;
                eyePts.push([Math.cos(a) * rEye, -0.004 * S + Math.sin(a) * rEye, 0]);
            }
            const eyelet = makeMesh(`maraca_${tag}_eyelet`, makeTaperedTube(eyePts, 0.0022 * S, { closed: true, tubularSeg: 14, radialSeg: 6 }), matBrass);
            mOff.add(eyelet);

            const cordDir = sgn;
            const cordPts = hasDisplayStand
                ? [
                    [0, -0.006 * S, 0],
                    [cordDir * 0.018 * S, -0.018 * S, 0.016 * S],
                    [cordDir * 0.034 * S, -0.006 * S, 0.032 * S],
                    [cordDir * 0.022 * S, 0.012 * S, 0.024 * S],
                    [0, -0.005 * S, 0.003 * S]
                ]
                : [
                    [0, -0.006 * S, 0],
                    [cordDir * 0.016 * S, -0.016 * S, 0.010 * S],
                    [cordDir * 0.028 * S, -0.032 * S, 0.012 * S],
                    [cordDir * 0.012 * S, -0.034 * S, 0.006 * S],
                    [0, -0.005 * S, 0.002 * S]
                ];
            const cordMesh = makeMesh(`maraca_${tag}_wrist_cord`, makeTaperedTube(cordPts, 0.0026 * S, { tubularSeg: 16, radialSeg: 6 }), matLeather);
            const bead = makeMesh(`maraca_${tag}_tassel_bead`, beadGeo, matBrass);
            bead.position.set(cordPts[2][0], cordPts[2][1], cordPts[2][2]);
            const tassel = makeMesh(`maraca_${tag}_tassel_fringe`, tasselGeo, primaryBandMat);
            tassel.position.set(cordPts[2][0], cordPts[2][1] - 0.004 * S, cordPts[2][2]);
            tassel.rotation.set(hasDisplayStand ? 0.25 : 1.15, 0, cordDir * 0.28);
            mOff.add(cordMesh, bead, tassel);
        }

        addSocket(`grip_${tag}`, mOff, [0, 0.072 * S, 0], [0, 0, 0], { provides: 'prop_small', accepts: ['prop_small', 'pickup'] });
        addAutoCollider(mOff, { name: `col_maraca_${tag}`, type: 'capsule', parentNode: mOff, axis: 'y', layer: 'prop' });
    }

    bulbGeo.dispose();
    bandLowGeo.dispose();
    bandMidGeo.dispose();
    bandUpGeo.dispose();
    crownGeo.dispose();
    collarGeo.dispose();
    handleGeo.dispose();
    pommelCapGeo.dispose();
    gripWrapGeo.dispose();
    studGeo.dispose();
    beadGeo.dispose();
    tasselGeo.dispose();

    if (hasDisplayStand) {
        const plinthBase = markNamedPart(makeMesh(
            'stand_plinth_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, { segments: 2, smoothness: 2.45, taper: 0.94 })),
            matStandWood
        ));
        plinthBase.position.set(0, L.footH + L.standH * 0.5 - 0.003 * S, 0);
        animGroup.add(plinthBase);

        const topTray = markNamedPart(makeMesh(
            'stand_top_tray',
            makeRecessedPanel(L.standW - 0.036 * S, 0.014 * S, L.standD - 0.036 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
            matWood
        ));
        topTray.position.set(0, L.plinthTopY + 0.004 * S, 0);
        animGroup.add(topTray);

        const accentStrip = makeMesh('stand_accent_strip', makeRoundedBox(L.standW * 0.62, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.5), matGlow, false);
        accentStrip.position.set(0, L.plinthTopY + 0.009 * S, L.standD * 0.5 - 0.025 * S);
        animGroup.add(accentStrip);

        const footGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, L.footH * 0.55], [0.013 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.standW * 0.5 - 0.034 * S), 0, sz * (L.standD * 0.5 - 0.028 * S));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.016 * S], [0.019 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);

        const uprightTops = {};
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cPos = collarWorldPositions[tag];
            const pPos = pommelWorldPositions[tag];

            const cup = makeMesh(`stand_pommel_cup_${tag}`, cupGeo, matFelt);
            cup.position.set(pPos[0], L.plinthTopY - 0.002 * S, pPos[2]);
            animGroup.add(cup);

            const postH = Math.max(0.06 * S, cPos[1] - L.plinthTopY + 0.012 * S);
            const postW = 0.034 * S;
            const uPts = [
                [-postW * 0.55, 0],
                [postW * 0.55, 0],
                [postW * 0.44, postH * 0.72],
                [postW * 0.62, postH],
                [postW * 0.34, postH],
                [postW * 0.24, postH - 0.020 * S],
                [-postW * 0.24, postH - 0.020 * S],
                [-postW * 0.34, postH],
                [-postW * 0.62, postH],
                [-postW * 0.44, postH * 0.72]
            ];
            const upright = markNamedPart(makeMesh(
                `stand_upright_${tag}`,
                bakeConvexEdgeHighlight(makeBeveledExtrude(uPts, 0.022 * S, 0.003 * S, { cornerRadius: 0.003 * S, bevelSegments: 2 })),
                matStandWood
            ));
            upright.position.set(cPos[0], L.plinthTopY - 0.004 * S, cPos[2]);
            animGroup.add(upright);

            const padPts = [
                [-postW * 0.36, postH - 0.002 * S, 0],
                [-postW * 0.24, postH - 0.021 * S, 0],
                [0, postH - 0.024 * S, 0],
                [postW * 0.24, postH - 0.021 * S, 0],
                [postW * 0.36, postH - 0.002 * S, 0]
            ];
            const feltPad = makeMesh(
                `stand_cradle_felt_${tag}`,
                makeTaperedTube(padPts, 0.0045 * S, { tubularSeg: 12, radialSeg: 8, profile: 'strap', aspect: 2.2 }),
                matFelt
            );
            feltPad.position.set(cPos[0], L.plinthTopY - 0.004 * S, cPos[2]);
            animGroup.add(feltPad);

            uprightTops[tag] = [cPos[0], L.plinthTopY + postH * 0.45, cPos[2]];
        }
        cupGeo.dispose();

        makeStrutBetween('stand_brass_stretcher', uprightTops.l, uprightTops.r, 0.0065 * S, matBrass, {
            parent: animGroup, embed: 0.010 * S, radialSeg: 10
        });

        const plaqueFrame = markNamedPart(makeMesh(
            'stand_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.008 * S, 0.0022 * S, 1, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, plinthBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('stand_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025 * S, parent: animGroup
        });

        const rearMedallionGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.003 * S], [0.012 * S, 0.005 * S], [0, 0.005 * S]
        ], 14);
        const rearMedallion = makeMesh('stand_rear_medallion', rearMedallionGeo, matBrass);
        rearMedallion.rotation.x = -Math.PI * 0.5;
        mountOnBounds(rearMedallion, plinthBase, '-z', 0.0015 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('stand_rear_badge_decal', rearMedallion, matRearBadgeDecal, [0.020 * S, 0.020 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0025 * S, parent: animGroup
        });
        rearMedallionGeo.dispose();

        addSocket('stand_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addAutoCollider(plinthBase, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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