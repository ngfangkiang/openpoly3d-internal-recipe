// Asset: military_dog_tags | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical twin military dog tags with punched eyelets, silencer rims, beaded ball chain, barrel coupler, and tritium locator charm.

export const meta = {
    id: 'military_dog_tags',
    name: 'Military Dog Tags',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_id_token'],
    sceneTags: ['military', 'dog_tags', 'tactical', 'loot', 'pickup', 'soldier', 'identification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'standard_issue', options: ['standard_issue', 'special_ops', 'officer_brass', 'recon_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tagSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        hasSilencerRims: { type: 'boolean', group: 'structure', default: true },
        hasTacticalCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Issue Pair', values: { edition: 'standard_issue', accentColor: '', tagSpread: 1.0, hasSilencerRims: true, hasTacticalCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Minimalist', values: { edition: 'recon_titanium', accentColor: '', tagSpread: 0.7, hasSilencerRims: false, hasTacticalCharm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Officer Brass Parade', values: { edition: 'officer_brass', accentColor: '', tagSpread: 1.3, hasSilencerRims: true, hasTacticalCharm: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Tritium', values: { edition: 'special_ops', accentColor: '#00E5FF', tagSpread: 1.1, hasSilencerRims: true, hasTacticalCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unsilenced Veteran', values: { edition: 'officer_brass', accentColor: '#FF9E2C', tagSpread: 1.2, hasSilencerRims: false, hasTacticalCharm: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_medkit_pouch', 'military_combat_helmet', 'tactical_radio_handset'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['standard_issue', 'special_ops', 'officer_brass', 'recon_titanium'], 'standard_issue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tagSpread = clamp(options.tagSpread, 0.6, 1.4, 1.0);
    const hasSilencerRims = options.hasSilencerRims !== undefined ? Boolean(options.hasSilencerRims) : true;
    const hasTacticalCharm = options.hasTacticalCharm !== undefined ? Boolean(options.hasTacticalCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, tagSpread, hasSilencerRims, hasTacticalCharm, nightMode, scale: S });

    const rarityMap = { standard_issue: 'rare', recon_titanium: 'rare', special_ops: 'epic', officer_brass: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'rare'
    });

    const PALETTES = {
        standard_issue: { tag: '#B8C4D0', chain: '#C8D3DE', rubber: '#2C3138', canvas: '#4B5B3E', leather: '#5A3A22', glow: '#38E57A', ink: '#2B333C', code: 'UNIT 07-A' },
        special_ops: { tag: '#3A414A', chain: '#4E5763', rubber: '#22262C', canvas: '#343B44', leather: '#3B3028', glow: '#00E5FF', ink: '#CFD8E3', code: 'SPEC OPS' },
        officer_brass: { tag: '#D4A24C', chain: '#E0B45A', rubber: '#3A2E25', canvas: '#4E4432', leather: '#6A4123', glow: '#FF9E2C', ink: '#3B2814', code: 'CMD 01-HQ' },
        recon_titanium: { tag: '#8E9AA8', chain: '#A4B0BE', rubber: '#344237', canvas: '#556054', leather: '#4D3A2A', glow: '#70F5A8', ink: '#222930', code: 'RECON 42' }
    };
    const pal = PALETTES[edition] || PALETTES.standard_issue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tagSpread,
        hasSilencerRims,
        hasTacticalCharm,
        baseW: 0.28 * S,
        baseH: 0.028 * S,
        baseD: 0.24 * S,
        padThick: 0.012 * S,
        padTopY: 0.036 * S,
        tagW: 0.106 * S,
        tagH: 0.186 * S,
        tagThick: 0.0076 * S,
        rEyelet: 0.010 * S,
        eyeletLocalY: 0.057 * S,
        rSilencer: 0.0068 * S,
        rChainCore: 0.0024 * S,
        rBead: 0.0058 * S,
        rCoupler: 0.0086 * S,
        rRivet: 0.0072 * S,
        rVial: 0.0115 * S,
        vialLen: 0.064 * S,
        tiltRad: -0.42
    });

    const matTag = makeMat('mat_dogtag_metal', 'primary_surface', {
        color: pal.tag, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matChain = makeMat('mat_dogtag_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRubber = makeMat('mat_dogtag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matCanvas = makeMat('mat_dogtag_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_dogtag_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_tritium_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_tritium_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const makeIdDecal = (name, lines, isBack) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.globalAlpha = 0.78;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.10, h * 0.26, w * 0.80, h * 0.62);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.39);
        ctx.lineTo(w * 0.84, h * 0.39);
        ctx.stroke();

        ctx.globalAlpha = 0.90;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px monospace';
        ctx.fillText(lines[0], w * 0.5, h * 0.33, w * 0.72);

        ctx.font = 'bold 34px monospace';
        ctx.fillText(lines[1], w * 0.5, h * 0.49, w * 0.72);
        ctx.fillText(lines[2], w * 0.5, h * 0.60, w * 0.72);
        ctx.fillText(lines[3], w * 0.5, h * 0.71, w * 0.72);

        ctx.font = 'bold 28px monospace';
        ctx.fillText(lines[4], w * 0.5, h * 0.81, w * 0.72);

        if (isBack) {
            ctx.beginPath();
            ctx.moveTo(w * 0.36, h * 0.18);
            ctx.lineTo(w * 0.50, h * 0.11);
            ctx.lineTo(w * 0.64, h * 0.18);
            ctx.lineWidth = 7;
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.22, alphaTest: 0.12 });

    const matDecalFront = makeIdDecal('mat_decal_tag_front', ['VANGUARD', pal.code, 'SN 4829-104', 'BLOOD O POS', 'MIL-SPEC'], false);
    const matDecalRear = makeIdDecal('mat_decal_tag_rear', ['ALPHA SQD', pal.code, 'SN 4829-104', 'ALLERGY NIL', 'DOG TAG II'], false);
    const matDecalBack = makeIdDecal('mat_decal_tag_back', ['PROPERTY OF', 'DEFENSE CORPS', 'DO NOT REMOVE', 'ID 07-8492', 'FIELD ISSUE'], true);

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.standard_issue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dogtag_metal) matByName.mat_dogtag_metal.color.set(p.tag);
        if (matByName.mat_dogtag_chain) matByName.mat_dogtag_chain.color.set(p.chain);
        if (matByName.mat_dogtag_rubber) matByName.mat_dogtag_rubber.color.set(p.rubber);
        if (matByName.mat_dogtag_canvas) matByName.mat_dogtag_canvas.color.set(p.canvas);
        if (matByName.mat_dogtag_leather) matByName.mat_dogtag_leather.color.set(p.leather);
        if (matByName.mat_tritium_core) {
            matByName.mat_tritium_core.color.set(g);
            setDayEmissive(matByName.mat_tritium_core, g, 0.36);
            setNightEmissive(matByName.mat_tritium_core, g, 1.55);
        }
    });

    // ---- 1. Grounded Tactical Display Base & Rear Field Cradle ----
    const baseTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, 2.35));
    const baseTray = makeMesh('tactical_base_tray', baseTrayGeo, matRubber);
    baseTray.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseTray));
    baseTrayGeo.dispose();

    const padGeo = makeRoundedBox(L.baseW - 0.028 * S, L.padThick, L.baseD - 0.028 * S, 0.010 * S, 2, 2.30);
    const basePad = makeMesh('tactical_canvas_pad', padGeo, matCanvas);
    basePad.position.set(0, L.padTopY - L.padThick * 0.5, 0);
    animGroup.add(markNamedPart(basePad));
    padGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.08, 0.008 * S, 6);
    const rivetOffX = L.baseW * 0.5 - 0.020 * S;
    const rivetOffZ = L.baseD * 0.5 - 0.020 * S;
    let rIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            rIdx += 1;
            const rv = makeMesh(`base_corner_rivet_${rIdx}`, rivetGeo, matChain);
            rv.position.set(sx * rivetOffX, L.baseH + 0.0015 * S, sz * rivetOffZ);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const catchRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.66, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.3));
    const catchRail = makeMesh('base_front_catch_rail', catchRailGeo, matLeather);
    catchRail.position.set(0, L.padTopY + 0.006 * S, 0.066 * S);
    animGroup.add(catchRail);
    catchRailGeo.dispose();

    const easelPts = [
        [-0.044 * S, 0], [0.030 * S, 0], [0.006 * S, 0.098 * S], [-0.036 * S, 0.098 * S]
    ];
    const easelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(easelPts, L.baseW * 0.50, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
    }));
    const easelMesh = makeMesh('base_rear_easel_cradle', easelGeo, matLeather);
    easelMesh.position.set(0, L.padTopY - 0.004 * S, -0.040 * S);
    animGroup.add(markNamedPart(easelMesh));
    easelGeo.dispose();

    const strapPts = [
        [-L.baseW * 0.255, L.padTopY + 0.044 * S, -0.022 * S],
        [-L.baseW * 0.255, L.padTopY + 0.044 * S, -0.080 * S],
        [0, L.padTopY + 0.044 * S, -0.088 * S],
        [L.baseW * 0.255, L.padTopY + 0.044 * S, -0.080 * S],
        [L.baseW * 0.255, L.padTopY + 0.044 * S, -0.022 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 16, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('easel_retention_strap', strapGeo, matRubber));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    const rearBuckle = makeMesh('easel_rear_buckle', buckleGeo, matChain);
    rearBuckle.position.set(0, L.padTopY + 0.044 * S, -0.089 * S);
    animGroup.add(rearBuckle);
    buckleGeo.dispose();

    // ---- 2. Twin Stadium Military Dog Tags & Silencer Rims ----
    const buildStadiumPoints = (w, h, withNotch) => {
        const r = w * 0.5;
        const straightHalf = Math.max(0.005 * S, h * 0.5 - r);
        const pts = [];
        const arcSeg = 12;
        for (let i = 0; i <= arcSeg; i++) {
            const a = (i / arcSeg) * Math.PI;
            pts.push([Math.cos(a) * r, straightHalf + Math.sin(a) * r]);
        }
        for (let i = 0; i <= arcSeg; i++) {
            const a = Math.PI + (i / arcSeg) * Math.PI;
            pts.push([Math.cos(a) * r, -straightHalf + Math.sin(a) * r]);
        }
        if (withNotch) {
            pts.push([r, -straightHalf * 0.42]);
            pts.push([r - 0.0085 * S, -straightHalf * 0.24]);
            pts.push([r, -straightHalf * 0.06]);
        }
        return pts;
    };

    const holePts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rEyelet, L.eyeletLocalY + Math.sin(a) * L.rEyelet]);
    }

    const tagOutline = buildStadiumPoints(L.tagW, L.tagH, true);
    const silencerLoopPts = buildStadiumPoints(L.tagW + 0.003 * S, L.tagH + 0.003 * S, false).map(([px, py]) => [px, py, 0]);

    const tagsFrame = makeGroup('dog_tags_display_frame');
    tagsFrame.position.set(0, L.padTopY + 0.006 * S, 0.036 * S);
    tagsFrame.rotation.set(L.tiltRad, 0, 0);
    animGroup.add(tagsFrame);

    const buildDogTag = (prefix, pos, rot, frontDecalMat, backDecalMat) => {
        const grp = makeGroup(`${prefix}_group`);
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(rot[0], rot[1], rot[2]);
        tagsFrame.add(grp);

        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagOutline, L.tagThick, 0.0022 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14, holes: [holePts]
        }));
        const plateMesh = makeMesh(`${prefix}_plate`, plateGeo, matTag);
        grp.add(markNamedPart(plateMesh));
        plateGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rEyelet * 0.92, -L.tagThick * 0.62],
            [L.rEyelet * 1.48, -L.tagThick * 0.62],
            [L.rEyelet * 1.56, -L.tagThick * 0.32],
            [L.rEyelet * 1.56, L.tagThick * 0.32],
            [L.rEyelet * 1.48, L.tagThick * 0.62],
            [L.rEyelet * 0.92, L.tagThick * 0.62]
        ], 14));
        const grom = makeMesh(`${prefix}_eyelet_grommet`, gromGeo, matChain);
        grom.position.set(0, L.eyeletLocalY, 0);
        grom.rotation.x = Math.PI * 0.5;
        grp.add(grom);
        gromGeo.dispose();

        if (hasSilencerRims) {
            const rimGeo = makeTaperedTube(silencerLoopPts, L.rSilencer, 32, 8, { closed: true, profile: 'round' });
            grp.add(markNamedPart(makeMesh(`${prefix}_silencer_rim`, rimGeo, matRubber)));
            rimGeo.dispose();
        }

        const decalW = L.tagW * 0.80;
        const decalH = L.tagH * 0.72;
        mountSurfaceDecal(`${prefix}_decal_front`, plateMesh, frontDecalMat, [decalW, decalH], {
            face: '+z', surfaceOffset: 0.0032 * S, offsetUV: [0, -0.012 * S], conformToSurface: 'auto', parent: grp
        });
        if (backDecalMat) {
            mountSurfaceDecal(`${prefix}_decal_back`, plateMesh, backDecalMat, [decalW, decalH], {
                face: '-z', surfaceOffset: 0.0032 * S, offsetUV: [0, -0.012 * S], conformToSurface: 'auto', parent: grp
            });
        }

        const ringPts = [];
        const rJump = 0.0155 * S;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([0, L.eyeletLocalY + rJump * 0.65 + Math.cos(a) * rJump, Math.sin(a) * rJump]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0028 * S, 14, 6, { closed: true });
        grp.add(makeMesh(`${prefix}_jump_ring`, ringGeo, matChain));
        ringGeo.dispose();

        const localAnchor = new THREE.Vector3(0, L.eyeletLocalY + rJump * 1.45, 0);
        localAnchor.applyEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'XYZ'));
        localAnchor.add(new THREE.Vector3(pos[0], pos[1], pos[2]));
        localAnchor.applyEuler(new THREE.Euler(L.tiltRad, 0, 0, 'XYZ'));
        localAnchor.add(tagsFrame.position);
        return [localAnchor.x, localAnchor.y, localAnchor.z];
    };

    const frontAnchor = buildDogTag(
        'dog_tag_front',
        [-0.022 * S * tagSpread, L.tagH * 0.50, 0.018 * S],
        [0, 0.06, 0.09 * tagSpread],
        matDecalFront,
        matDecalBack
    );
    const rearAnchor = buildDogTag(
        'dog_tag_rear',
        [0.028 * S * tagSpread, L.tagH * 0.48, -0.016 * S],
        [0, -0.07, -0.14 * tagSpread],
        matDecalRear,
        matDecalBack
    );

    // ---- 3. Beaded Military Ball Chain & Barrel Clasp Coupler ----
    const coilY = L.padTopY + L.rBead * 0.85;
    const chainWaypoints = [
        frontAnchor,
        [frontAnchor[0] - 0.026 * S, frontAnchor[1] + 0.036 * S, frontAnchor[2] - 0.010 * S],
        [-0.088 * S, L.padTopY + 0.145 * S, 0.022 * S],
        [-0.102 * S, L.padTopY + 0.055 * S, 0.068 * S],
        [-0.080 * S, coilY, 0.084 * S],
        [-0.012 * S, coilY, 0.096 * S],
        [0.058 * S, coilY, 0.088 * S],
        [0.098 * S, coilY, 0.044 * S],
        [0.094 * S, L.padTopY + 0.065 * S, -0.036 * S],
        [rearAnchor[0] + 0.028 * S, rearAnchor[1] + 0.034 * S, rearAnchor[2] - 0.012 * S],
        rearAnchor
    ];

    const chainCoreGeo = makeTaperedTube(chainWaypoints, L.rChainCore, 36, 6, { closed: false });
    animGroup.add(markNamedPart(makeMesh('ball_chain_wire_core', chainCoreGeo, matChain)));
    chainCoreGeo.dispose();

    const chainCurve = new THREE.CatmullRomCurve3(chainWaypoints.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const beadCount = 22;
    for (let i = 1; i < beadCount; i++) {
        const u = i / beadCount;
        if (Math.abs(u - 0.18) < 0.035) continue;
        const pt = chainCurve.getPoint(u);
        const bead = makeMesh(`ball_chain_bead_${i}`, beadGeo, matChain);
        bead.position.copy(pt);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const couplerPt = chainCurve.getPoint(0.18);
    const couplerTan = chainCurve.getTangent(0.18).normalize();
    const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.013 * S], [L.rCoupler * 0.72, -0.013 * S], [L.rCoupler, -0.008 * S],
        [L.rCoupler * 0.88, 0], [L.rCoupler, 0.008 * S], [L.rCoupler * 0.72, 0.013 * S], [0, 0.013 * S]
    ], 12));
    const coupler = makeMesh('ball_chain_barrel_coupler', couplerGeo, matChain);
    coupler.position.copy(couplerPt);
    coupler.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), couplerTan);
    animGroup.add(markNamedPart(coupler));
    couplerGeo.dispose();

    // ---- 4. Energy Core Pivot: Tritium Locator Capsule + P-38 Field Tab ----
    const corePivotPos = hasTacticalCharm
        ? [0.068 * S, L.padTopY + L.rVial * 0.92, 0.072 * S]
        : [0, L.baseH * 0.52, L.baseD * 0.5 - 0.002 * S];
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, corePivotPos, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });

    if (hasTacticalCharm) {
        const charmLinkPts = [
            frontAnchor,
            [frontAnchor[0] + 0.022 * S, frontAnchor[1] - 0.055 * S, frontAnchor[2] + 0.028 * S],
            [0.048 * S, L.padTopY + 0.048 * S, 0.074 * S],
            [corePivotPos[0] - 0.022 * S, corePivotPos[1] + 0.004 * S, corePivotPos[2] - 0.014 * S]
        ];
        const charmChainGeo = makeTaperedTube(charmLinkPts, L.rChainCore * 1.15, 16, 6, { closed: false });
        animGroup.add(makeMesh('charm_drop_chain', charmChainGeo, matChain));
        charmChainGeo.dispose();

        const vialOffset = makeOffsetGroup(corePivot, 'tritium_vial_offset', { rot: [0, -0.52, Math.PI * 0.5] });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.vialLen * 0.5], [L.rVial * 1.12, -L.vialLen * 0.5], [L.rVial * 1.18, -L.vialLen * 0.30],
            [L.rVial * 0.96, -L.vialLen * 0.28], [0, -L.vialLen * 0.28]
        ], 12));
        vialOffset.add(markNamedPart(makeMesh('tritium_cap_bot', capGeo, matChain)));
        const topCap = makeMesh('tritium_cap_top', capGeo, matChain);
        topCap.rotation.z = Math.PI;
        vialOffset.add(topCap);
        capGeo.dispose();

        const vialGlassGeo = makeLatheProfile([
            [0, -L.vialLen * 0.30], [L.rVial, -L.vialLen * 0.30], [L.rVial, L.vialLen * 0.30], [0, L.vialLen * 0.30]
        ], 14);
        vialOffset.add(markNamedPart(makeMesh('tritium_vial_glass', vialGlassGeo, matGlass, false)));
        vialGlassGeo.dispose();

        const vialCoreGeo = makeLatheProfile([
            [0, -L.vialLen * 0.26], [L.rVial * 0.58, -L.vialLen * 0.26], [L.rVial * 0.58, L.vialLen * 0.26], [0, L.vialLen * 0.26]
        ], 12);
        vialOffset.add(markNamedPart(makeMesh('tritium_vial_core', vialCoreGeo, matGlow, false)));
        vialCoreGeo.dispose();

        const p38Pts = [
            [-0.015 * S, -0.024 * S], [0.015 * S, -0.024 * S], [0.015 * S, 0.016 * S],
            [0.005 * S, 0.024 * S], [-0.015 * S, 0.024 * S]
        ];
        const p38Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(p38Pts, 0.0042 * S, 0.0012 * S, {
            axis: 'y', bevelSegments: 1, smoothBevel: true
        }));
        const p38Mesh = makeMesh('charm_p38_field_tab', p38Geo, matTag);
        p38Mesh.position.set(-0.088 * S, L.padTopY + 0.0024 * S, 0.044 * S);
        p38Mesh.rotation.y = 0.38;
        animGroup.add(markNamedPart(p38Mesh));
        p38Geo.dispose();
    } else {
        const pipHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        corePivot.add(makeMesh('base_status_pip_housing', pipHousingGeo, matChain));
        pipHousingGeo.dispose();

        const pipCoreGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.005 * S, 0.002 * S, 1, 2.2);
        const pipCore = makeMesh('base_status_pip_core', pipCoreGeo, matGlow, false);
        pipCore.position.set(0, 0, 0.004 * S);
        corePivot.add(markNamedPart(pipCore));
        pipCoreGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.padTopY + L.tagH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_military_dog_tags', type: 'box', parentNode: animGroup, layer: 'pickup' });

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