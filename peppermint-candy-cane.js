// Asset: peppermint_candy_cane | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted J-hook peppermint candy cane with 3D helical stripes, cocoa dip, festive satin bow, holly, jingle bell & glowing sugar-star charm.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'peppermint_candy_cane',
    name: 'Peppermint Candy Cane',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['candy', 'candy_cane', 'peppermint', 'food', 'dessert', 'holiday', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'peppermint', options: ['peppermint', 'spearmint', 'berry_frost', 'golden_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caneHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.02 },
        hookCurve: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasRibbonBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Peppermint', values: { flavor: 'peppermint', accentColor: '', caneHeight: 0.48, hookCurve: 1.0, hasRibbonBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Spearmint Stick', values: { flavor: 'spearmint', accentColor: '', caneHeight: 0.38, hookCurve: 0.85, hasRibbonBow: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Caramel Cane', values: { flavor: 'golden_caramel', accentColor: '', caneHeight: 0.60, hookCurve: 1.20, hasRibbonBow: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Frostlight Sugar Cane', values: { flavor: 'berry_frost', accentColor: '#00E5FF', caneHeight: 0.50, hookCurve: 1.05, hasRibbonBow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ruby Cane', values: { flavor: 'peppermint', accentColor: '#FF3B6B', caneHeight: 0.54, hookCurve: 0.90, hasRibbonBow: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gingerbread_cookie_man', 'hot_cocoa_marshmallow_mug', 'frosted_holiday_cupcake', 'festive_gift_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['peppermint', 'spearmint', 'berry_frost', 'golden_caramel'], 'peppermint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caneHeight = clamp(options.caneHeight, 0.36, 0.62, 0.48);
    const hookCurve = clamp(options.hookCurve, 0.80, 1.25, 1.0);
    const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, caneHeight, hookCurve, hasRibbonBow, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        peppermint: { base: '#FFF7F2', stripe: '#D62839', pin: '#2F8F5B', dip: '#54301E', ribbon: '#C93B4B', glow: '#FF9E2C' },
        spearmint: { base: '#F4FFF8', stripe: '#2B9E62', pin: '#D62839', dip: '#4A2B1B', ribbon: '#D4A24C', glow: '#4CE8A0' },
        berry_frost: { base: '#F4F7FF', stripe: '#7C4DFF', pin: '#39B8FF', dip: '#3B2848', ribbon: '#2F6FD6', glow: '#00E5FF' },
        golden_caramel: { base: '#FFF5E1', stripe: '#C96A1B', pin: '#8C3F19', dip: '#4A2814', ribbon: '#B8333D', glow: '#FFB833' }
    };
    const pal = PALETTES[flavor] || PALETTES.peppermint;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCane = 0.031 * S * (0.88 + 0.12 * hookCurve);
    const rHook = 0.084 * S * hookCurve;
    const totalH = caneHeight * S;
    const shaftBotY = rCane;
    const hookCenterY = Math.max(shaftBotY + 0.14 * S, totalH - rHook - rCane);
    const shaftX = -rHook * 0.62;
    const hookCenterX = shaftX + rHook;
    const shaftLen = hookCenterY - shaftBotY;
    const hookArcAngle = Math.PI * 1.12;
    const hookArcLen = rHook * hookArcAngle;
    const tailLen = 0.028 * S;
    const totalArcLen = shaftLen + hookArcLen + tailLen;
    const dipTopY = shaftBotY + shaftLen * 0.34;
    const bowY = shaftBotY + shaftLen * 0.68;

    const L = strictLayout({
        S, rCane, rHook, totalH, shaftBotY, hookCenterY, shaftX, hookCenterX,
        shaftLen, hookArcAngle, hookArcLen, tailLen, totalArcLen,
        dipTopY, bowY, rDip: rCane + 0.0085 * S, rStripe: 0.0062 * S, rPin: 0.0036 * S,
        rStar: 0.023 * S, rBell: 0.017 * S, rBerry: 0.0095 * S
    });

    const matWhite = makeMat('mat_cane_white', 'organic_skin', {
        color: pal.base, roughness: 0.14, metalness: 0.02, clearcoat: 0.65, clearcoatRoughness: 0.12,
        aoMode: 'warm', aoBottom: 0.88, aoTop: 1.0
    });
    const matStripe = makeMat('mat_cane_stripe', 'primary_surface', {
        color: stripeHex, roughness: 0.15, metalness: 0.04, clearcoat: 0.62, clearcoatRoughness: 0.14,
        aoMode: 'warm', aoBottom: 0.86, aoTop: 1.0
    });
    const matPin = makeMat('mat_cane_pinstripe', 'secondary_trim', {
        color: pal.pin, roughness: 0.18, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.16
    });
    const matDip = makeMat('mat_cocoa_dip', 'wood_natural', {
        color: pal.dip, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.78, aoTop: 0.98
    });
    const matSprinkleA = makeMat('mat_sprinkle_gold', 'metal_hardware', {
        color: '#FFD166', roughness: 0.22, metalness: 0.42, hdrMetalness: 0.72
    });
    const matSprinkleB = makeMat('mat_sprinkle_mint', 'secondary_trim', {
        color: '#7CE8C4', roughness: 0.24, metalness: 0.05
    });
    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold',
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.0
    });
    const matHolly = makeMat('mat_holly_leaf', 'cloth_accent', {
        color: '#2B7A4B', roughness: 0.36, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBerry = makeMat('mat_holly_berry', 'primary_surface', {
        color: '#E0243C', roughness: 0.12, metalness: 0.06, clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matGold = makeMat('mat_gold_bell', 'metal_hardware', {
        color: '#E2B44F', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTagPaper = makeMat('mat_tag_paper', 'wood_natural', {
        color: '#F7EAD2', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matStarGlow = makeMat('mat_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.strokeStyle = '#2B7A4B';
        ctx.lineWidth = Math.round(w * 0.032);
        const cx = w * 0.5, cy = h * 0.40, r = w * 0.19;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET', w * 0.5, h * 0.76, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.peppermint;
        const stHex = rHex(applied.accentColor, p.stripe);
        const glHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cane_white) matByName.mat_cane_white.color.set(p.base);
        if (matByName.mat_cane_stripe) matByName.mat_cane_stripe.color.set(stHex);
        if (matByName.mat_cane_pinstripe) matByName.mat_cane_pinstripe.color.set(p.pin);
        if (matByName.mat_cocoa_dip) matByName.mat_cocoa_dip.color.set(p.dip);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
        if (matByName.mat_star_glow) {
            matByName.mat_star_glow.color.set(glHex);
            setDayEmissive(matByName.mat_star_glow, glHex, 0.30);
            setNightEmissive(matByName.mat_star_glow, glHex, 1.55);
        }
    });

    const evalCaneFrame = (sRaw) => {
        const s = Math.max(0, Math.min(L.totalArcLen, sRaw));
        if (s <= L.shaftLen) {
            return {
                pos: [L.shaftX, L.shaftBotY + s, 0],
                normal: [1, 0, 0],
                binormal: [0, 0, 1]
            };
        }
        const sHook = s - L.shaftLen;
        if (sHook <= L.hookArcLen) {
            const theta = Math.PI - sHook / L.rHook;
            const c = Math.cos(theta), sn = Math.sin(theta);
            return {
                pos: [L.hookCenterX + c * L.rHook, L.hookCenterY + sn * L.rHook, 0],
                normal: [-c, -sn, 0],
                binormal: [0, 0, 1]
            };
        }
        const sTail = sHook - L.hookArcLen;
        const thetaEnd = Math.PI - L.hookArcAngle;
        const cE = Math.cos(thetaEnd), snE = Math.sin(thetaEnd);
        const tx = snE, ty = -cE;
        return {
            pos: [
                L.hookCenterX + cE * L.rHook + tx * sTail,
                L.hookCenterY + snE * L.rHook + ty * sTail,
                0
            ],
            normal: [-cE, -snE, 0],
            binormal: [0, 0, 1]
        };
    };

    const canePts = [];
    const caneSamples = 32;
    for (let i = 0; i <= caneSamples; i++) {
        canePts.push(evalCaneFrame((i / caneSamples) * L.totalArcLen).pos);
    }
    const bodyGeo = makeTaperedTube(canePts, L.rCane, 36, 14, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cane_sugar_body', bodyGeo, matWhite)));
    bodyGeo.dispose();

    const endCapGeo = makeSmoothBlob(L.rCane * 0.99, { wSeg: 12, hSeg: 10, amp: 0.0, seed: 11 });
    const botCap = makeMesh('cane_tip_bottom', endCapGeo, matDip);
    botCap.position.set(canePts[0][0], canePts[0][1], canePts[0][2]);
    animGroup.add(botCap);
    const hookCap = makeMesh('cane_tip_hook', endCapGeo, matWhite);
    const endPt = canePts[canePts.length - 1];
    hookCap.position.set(endPt[0], endPt[1], endPt[2]);
    animGroup.add(hookCap);
    endCapGeo.dispose();

    const buildHelixStripe = (name, phaseRad, turns, radiusTube, rOffsetFrac, mat) => {
        const pts = [];
        const samples = 52;
        const sStart = L.dipTopY - L.shaftBotY - 0.012 * S;
        const sEnd = L.totalArcLen - 0.008 * S;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const s = sStart + u * (sEnd - sStart);
            const f = evalCaneFrame(s);
            const phi = phaseRad + (s / L.totalArcLen) * turns * Math.PI * 2;
            const cp = Math.cos(phi), sp = Math.sin(phi);
            const rOff = L.rCane * rOffsetFrac;
            pts.push([
                f.pos[0] + (f.normal[0] * cp + f.binormal[0] * sp) * rOff,
                f.pos[1] + (f.normal[1] * cp + f.binormal[1] * sp) * rOff,
                f.pos[2] + (f.normal[2] * cp + f.binormal[2] * sp) * rOff
            ]);
        }
        const geo = makeTaperedTube(pts, radiusTube, 44, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(name, geo, mat));
        geo.dispose();
    };

    const stripeTurns = 3.6;
    buildHelixStripe('cane_stripe_primary_1', 0, stripeTurns, L.rStripe, 0.955, matStripe);
    buildHelixStripe('cane_stripe_primary_2', Math.PI, stripeTurns, L.rStripe, 0.955, matStripe);
    buildHelixStripe('cane_stripe_pinstripe_1', Math.PI * 0.5, stripeTurns, L.rPin, 0.975, matPin);
    buildHelixStripe('cane_stripe_pinstripe_2', Math.PI * 1.5, stripeTurns, L.rPin, 0.975, matPin);

    const dipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDip * 0.86, 0],
        [L.rDip * 1.02, 0.012 * S],
        [L.rDip, L.dipTopY - 0.014 * S],
        [L.rDip * 1.03, L.dipTopY - 0.004 * S],
        [L.rCane * 0.95, L.dipTopY + 0.004 * S],
        [0, L.dipTopY + 0.004 * S]
    ], 16));
    const dipMesh = markNamedPart(makeMesh('cane_cocoa_dip', dipGeo, matDip));
    dipMesh.position.set(L.shaftX, 0, 0);
    animGroup.add(dipMesh);
    dipGeo.dispose();

    const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.75, scaleZ: 0.85, seed: 23 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const drip = makeMesh(`cane_dip_drip_${i + 1}`, dripGeo, matDip);
        drip.position.set(
            L.shaftX + Math.cos(ang) * (L.rDip - 0.002 * S),
            L.dipTopY - (0.008 + (i % 2) * 0.012) * S,
            Math.sin(ang) * (L.rDip - 0.002 * S)
        );
        animGroup.add(drip);
    }
    dripGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.0055 * S, 0.012 * S, 0.0055 * S, 0.0022 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.35;
        const yFrac = 0.26 + ((i * 37) % 100) / 100 * 0.56;
        const sprMat = i % 2 === 0 ? matSprinkleA : matSprinkleB;
        const spr = makeMesh(`cane_sprinkle_${i + 1}`, sprinkleGeo, sprMat);
        spr.position.set(
            L.shaftX + Math.cos(ang) * (L.rDip + 0.0012 * S),
            L.dipTopY * yFrac,
            Math.sin(ang) * (L.rDip + 0.0012 * S)
        );
        spr.rotation.set(0.35 * (i % 3 - 1), -ang, 0.45 * ((i + 1) % 2 === 0 ? 1 : -1));
        animGroup.add(spr);
    }
    sprinkleGeo.dispose();

    const hookTopInnerY = L.hookCenterY + L.rHook - L.rCane;
    const starY = hookTopInnerY - 0.038 * S;
    const claspGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 8, 14);
    const claspMesh = makeMesh('charm_clasp_ring', claspGeo, matGold);
    claspMesh.position.set(L.hookCenterX, hookTopInnerY - 0.004 * S, 0);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    makeStrutBetween('charm_hang_stem',
        [L.hookCenterX, hookTopInnerY + 0.006 * S, 0],
        [L.hookCenterX, starY + L.rStar * 0.72, 0],
        0.0028 * S, matGold, { embed: 0.003 * S, radialSeg: 6, parent: animGroup }
    );

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.hookCenterX, starY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 + Math.PI * 0.5;
        const r = i % 2 === 0 ? L.rStar : L.rStar * 0.46;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.009 * S, 0.0028 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }));
    corePivot.add(markNamedPart(makeMesh('sugar_star_charm', starGeo, matStarGlow)));
    starGeo.dispose();

    const starBezelGeo = new THREE.TorusGeometry(L.rStar * 0.34, 0.0025 * S, 6, 12);
    corePivot.add(makeMesh('sugar_star_ring', starBezelGeo, matGold));
    starBezelGeo.dispose();

    if (hasRibbonBow) {
        const rCollar = L.rCane + 0.0105 * S;
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCane * 0.85, -0.015 * S],
            [rCollar, -0.013 * S],
            [rCollar * 1.04, 0],
            [rCollar, 0.013 * S],
            [L.rCane * 0.85, 0.015 * S]
        ], 16));
        const collarMesh = markNamedPart(makeMesh('ribbon_collar_wrap', collarGeo, matRibbon));
        collarMesh.position.set(L.shaftX, L.bowY, 0);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.3));
        const backClasp = makeMesh('ribbon_back_clasp', backClaspGeo, matGold);
        backClasp.position.set(L.shaftX, L.bowY, -(rCollar + 0.002 * S));
        animGroup.add(backClasp);
        backClaspGeo.dispose();

        const knotZ = rCollar + 0.008 * S;
        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4));
        const knotMesh = markNamedPart(makeMesh('ribbon_knot_center', knotGeo, matRibbon));
        knotMesh.position.set(L.shaftX, L.bowY, knotZ);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const loopPts = [
                [L.shaftX + sgn * 0.006 * S, L.bowY + 0.004 * S, knotZ],
                [L.shaftX + sgn * 0.044 * S, L.bowY + 0.032 * S, knotZ + 0.010 * S],
                [L.shaftX + sgn * 0.068 * S, L.bowY + 0.004 * S, knotZ + 0.014 * S],
                [L.shaftX + sgn * 0.042 * S, L.bowY - 0.024 * S, knotZ + 0.008 * S],
                [L.shaftX + sgn * 0.006 * S, L.bowY - 0.004 * S, knotZ]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.008 * S, 0.013 * S, 0.015 * S, 0.012 * S, 0.008 * S], 16, 8, {
                profile: 'ribbon', aspect: 2.1, normalHint: [0, 0, 1], capEnds: true
            });
            animGroup.add(makeMesh(`ribbon_loop_${side}`, loopGeo, matRibbon));
            loopGeo.dispose();

            const tailPts = [
                [L.shaftX + sgn * 0.008 * S, L.bowY - 0.006 * S, knotZ + 0.002 * S],
                [L.shaftX + sgn * 0.026 * S, L.bowY - 0.044 * S, knotZ + 0.012 * S],
                [L.shaftX + sgn * 0.040 * S, L.bowY - 0.092 * S, knotZ + 0.016 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.010 * S, 0.012 * S], 12, 6, {
                profile: 'ribbon', aspect: 2.4, normalHint: [0, 0, 1], capEnds: true
            });
            animGroup.add(makeMesh(`ribbon_tail_${side}`, tailGeo, matRibbon));
            tailGeo.dispose();
        }

        const leafPts = [
            [0, 0], [0.014 * S, 0.008 * S], [0.010 * S, 0.020 * S],
            [0.022 * S, 0.032 * S], [0.011 * S, 0.044 * S], [0, 0.060 * S],
            [-0.011 * S, 0.044 * S], [-0.022 * S, 0.032 * S], [-0.010 * S, 0.020 * S],
            [-0.014 * S, 0.008 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.0055 * S, 0.0018 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        }));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const leaf = makeMesh(`holly_leaf_${side}`, leafGeo, matHolly);
            leaf.position.set(L.shaftX + sgn * 0.008 * S, L.bowY + 0.006 * S, knotZ + 0.004 * S);
            leaf.rotation.set(0.18, sgn * 0.22, -sgn * 0.72);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 8, amp: 0.03, seed: 41 });
        for (const [bi, bx, by, bz] of [
            [1, 0, 0.008, 0.012],
            [2, -0.010, -0.004, 0.011],
            [3, 0.010, -0.004, 0.011]
        ]) {
            const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry);
            berry.position.set(L.shaftX + bx * S, L.bowY + by * S, knotZ + bz * S);
            animGroup.add(berry);
        }
        berryGeo.dispose();

        const bellY = L.bowY - 0.036 * S;
        const bellZ = knotZ + 0.011 * S;
        const bellRingGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 6, 12);
        const bellRing = makeMesh('jingle_bell_ring', bellRingGeo, matGold);
        bellRing.position.set(L.shaftX, bellY + L.rBell * 0.92, bellZ);
        animGroup.add(bellRing);
        bellRingGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.rBell],
            [L.rBell * 0.72, -L.rBell * 0.78],
            [L.rBell * 1.04, -L.rBell * 0.12],
            [L.rBell * 1.10, 0],
            [L.rBell * 0.96, L.rBell * 0.35],
            [L.rBell * 0.62, L.rBell * 0.88],
            [0, L.rBell]
        ], 14));
        const bellMesh = markNamedPart(makeMesh('jingle_bell_body', bellGeo, matGold));
        bellMesh.position.set(L.shaftX, bellY, bellZ);
        animGroup.add(bellMesh);
        bellGeo.dispose();

        const clapperGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const clapper = makeMesh('jingle_bell_clapper', clapperGeo, matGold);
        clapper.position.set(L.shaftX, bellY - L.rBell * 0.85, bellZ);
        animGroup.add(clapper);
        clapperGeo.dispose();

        const tagX = L.shaftX - rCollar - 0.044 * S;
        const tagY = L.bowY - 0.038 * S;
        const tagZ = knotZ * 0.55;
        makeStrutBetween('gift_tag_string',
            [L.shaftX - rCollar * 0.75, L.bowY, tagZ],
            [tagX + 0.012 * S, tagY + 0.024 * S, tagZ],
            0.0022 * S, matGold, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
        );
        const tagCardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.007 * S, 0.0025 * S, 1, 2.4));
        const tagCard = markNamedPart(makeMesh('gift_tag_card', tagCardGeo, matTagPaper));
        tagCard.position.set(tagX, tagY, tagZ);
        tagCard.rotation.set(0.05, 0.24, 0.18);
        animGroup.add(tagCard);
        tagCardGeo.dispose();

        mountSurfaceDecal('gift_tag_decal', tagCard, tagDecalMat, [0.040 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: tagCard
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_candy_cane_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}