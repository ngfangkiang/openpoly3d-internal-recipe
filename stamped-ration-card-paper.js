// Asset: stamped_ration_card_paper | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Layered ration card folio with perforated tear-off coupons, brass binder clip, crimson wax seal, and hardwood hand-stamp.
export const meta = {
    id: 'stamped_ration_card_paper',
    name: 'Stamped Ration Card Paper',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inspectable_document'],
    sceneTags: ['ration_card', 'document', 'paper', 'stamp', 'pickup', 'detective', 'vintage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'standard', options: ['standard', 'emergency', 'archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        couponCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasWaxSeal: { type: 'boolean', group: 'structure', default: true },
        hasStampProp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Issued Ration Dossier', values: { edition: 'standard', accentColor: '', couponCount: 3, hasWaxSeal: true, hasStampProp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Ration Slip', values: { edition: 'standard', accentColor: '', couponCount: 2, hasWaxSeal: false, hasStampProp: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Archive Folio', values: { edition: 'archive', accentColor: '', couponCount: 4, hasWaxSeal: true, hasStampProp: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'UV Verified Night Card', values: { edition: 'standard', accentColor: '#00E5FF', couponCount: 3, hasWaxSeal: true, hasStampProp: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emergency Sealed Card', values: { edition: 'emergency', accentColor: '#FF9E2C', couponCount: 4, hasWaxSeal: true, hasStampProp: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['brass_evidence_magnifier', 'wax_sealed_case_dossier', 'vintage_ink_pad_tin', 'ration_supply_tin_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['standard', 'emergency', 'archive'], 'standard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const couponCount = clampInt(options.couponCount, 2, 4, 3);
    const hasWaxSeal = options.hasWaxSeal !== undefined ? Boolean(options.hasWaxSeal) : true;
    const hasStampProp = options.hasStampProp !== undefined ? Boolean(options.hasStampProp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, couponCount, hasWaxSeal, hasStampProp, nightMode, scale: S });

    const rarityMap = { standard: 'rare', emergency: 'epic', archive: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'rare'
    });

    const PALETTES = {
        standard: {
            backing: '#C4A478', slip: '#E5D5B5', paper: '#F6EBD4', spine: '#5A3A22',
            brass: '#D4A24C', wax: '#B8293D', ribbon: '#8F2434', ink: '#B22222',
            wood: '#8A5A32', rubber: '#3A414A', uv: '#00E5FF'
        },
        emergency: {
            backing: '#A88258', slip: '#EAD7B0', paper: '#F8E7C2', spine: '#7A2E2B',
            brass: '#C9963E', wax: '#D64526', ribbon: '#A6331C', ink: '#9E1B1B',
            wood: '#6E4726', rubber: '#2E333B', uv: '#FF9E2C'
        },
        archive: {
            backing: '#8B7968', slip: '#DCD6C8', paper: '#EFEAE0', spine: '#2F465E',
            brass: '#B8C4D0', wax: '#2F5FA8', ribbon: '#22467D', ink: '#2B4C7E',
            wood: '#5E3D24', rubber: '#353B45', uv: '#00E5FF'
        }
    };
    const pal = PALETTES[edition] || PALETTES.standard;
    const uvHex = resolveHex(accentColor, pal.uv);

    const L = strictLayout({
        S,
        couponCount,
        hasWaxSeal,
        hasStampProp,
        backW: 0.48 * S,
        backH: 0.014 * S,
        backD: 0.32 * S,
        spineW: 0.036 * S,
        slipW: 0.30 * S,
        slipH: 0.008 * S,
        slipD: 0.25 * S,
        cardW: 0.29 * S,
        cardH: 0.011 * S,
        cardD: 0.24 * S,
        cardOffsetX: -0.064 * S,
        cardOffsetZ: 0.010 * S,
        stubW: 0.044 * S,
        stubEmbed: 0.008 * S,
        rWax: 0.033 * S,
        waxX: 0.172 * S,
        waxZ: 0.084 * S,
        stampX: 0.175 * S,
        stampZ: -0.048 * S,
        stampPlinthW: 0.068 * S,
        stampPlinthD: 0.084 * S,
        stampPlinthH: 0.022 * S,
        stampHandleH: 0.088 * S,
        rGrommet: 0.014 * S,
        rRivet: 0.0055 * S,
        rWire: 0.0042 * S
    });

    const cardBaseY = L.backH + L.slipH;
    const cardTopY = cardBaseY + L.cardH;

    const matBacking = makeMat('mat_ration_backing', 'wood_natural', {
        color: pal.backing, roughness: 0.86, metalness: 0.02, microKind: 'cloth', weathering: roleProfile.weatheringPreset
    });
    const matSlip = makeMat('mat_ration_slip', 'cloth_accent', {
        color: pal.slip, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matPaper = makeMat('mat_ration_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matSpine = makeMat('mat_ration_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_ration_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_ration_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.20, metalness: 0.06, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_ration_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03, microKind: 'wood'
    });
    const matRubber = makeMat('mat_stamp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
    });
    const matUv = makeMat('mat_ration_uv', 'emissive_core', {
        color: uvHex, roughness: 0.16, metalness: 0.12,
        emissive: uvHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: uvHex, dayEmissiveIntensity: 0.10,
        nightEmissive: uvHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPrintDecal = makeCanvasDecal('mat_ration_print_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.paper;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#3E3328';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#3E3328';
        ctx.fillRect(32, 34, w - 64, 54);
        ctx.fillStyle = pal.paper;
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('OFFICIAL RATION CARD', w * 0.5, 70, w - 90);

        ctx.fillStyle = '#4B3E31';
        ctx.font = 'bold 18px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`SERIES: ${edition.toUpperCase()}  NO. 407-B`, 38, 118, w - 80);
        ctx.fillText('HOLDER: DISTRICT IV  •  VALID', 38, 144, w - 80);

        ctx.strokeStyle = '#6A5B4B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(34, 160);
        ctx.lineTo(w - 34, 160);
        ctx.stroke();

        const labels = ['FLOUR', 'SUGAR', 'FUEL', 'RICE', 'TEA', 'OIL'];
        const cols = 3, rows = 2;
        const gx = 38, gy = 176, gw = (w - 76) / cols, gh = 136;
        ctx.setLineDash([7, 5]);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const bx = gx + c * gw;
                const by = gy + r * gh;
                ctx.strokeStyle = '#756656';
                ctx.lineWidth = 2;
                ctx.strokeRect(bx + 4, by + 4, gw - 8, gh - 8);
                ctx.fillStyle = '#3A2F24';
                ctx.font = 'bold 20px serif';
                ctx.textAlign = 'center';
                ctx.fillText(labels[r * cols + c], bx + gw * 0.5, by + 48, gw - 20);
                ctx.font = '15px monospace';
                ctx.fillStyle = '#6B5C4C';
                ctx.fillText(`UNIT 0${r * cols + c + 1}`, bx + gw * 0.5, by + 82, gw - 20);
                ctx.fillText('A-407', bx + gw * 0.5, by + 108, gw - 20);
            }
        }
        ctx.setLineDash([]);

        ctx.save();
        ctx.translate(w * 0.67, h * 0.68);
        ctx.rotate(-0.28);
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.globalAlpha = 0.86;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(-56, -18, 112, 36);
        ctx.fillStyle = pal.paper;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISSUED', 0, 7, 100);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 13px monospace';
        ctx.fillText('SUPPLY DEPT', 0, -28, 92);
        ctx.fillText('VERIFIED', 0, 42, 92);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, alphaTest: 0.1 });

    const matBackDecal = makeCanvasDecal('mat_ration_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#524234';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#4B3B2E';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ARCHIVE FOLIO #407-B', w * 0.5, h * 0.44, w - 60);
        ctx.font = '15px serif';
        ctx.fillText('NON-TRANSFERABLE SUPPLY RECORD', w * 0.5, h * 0.60, w - 60);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.1 });

    const matWaxCrestDecal = makeCanvasDecal('mat_wax_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C97D';
        ctx.fillStyle = '#F2C97D';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, alphaTest: 0.2, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.standard;
        const g = rHex(applied.accentColor, p.uv);
        if (matByName.mat_ration_backing) matByName.mat_ration_backing.color.set(p.backing);
        if (matByName.mat_ration_slip) matByName.mat_ration_slip.color.set(p.slip);
        if (matByName.mat_ration_paper) matByName.mat_ration_paper.color.set(p.paper);
        if (matByName.mat_ration_spine) matByName.mat_ration_spine.color.set(p.spine);
        if (matByName.mat_ration_brass) matByName.mat_ration_brass.color.set(p.brass);
        if (matByName.mat_ration_wax) matByName.mat_ration_wax.color.set(p.wax);
        if (matByName.mat_ration_ribbon) matByName.mat_ration_ribbon.color.set(p.ribbon);
        if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.wood);
        if (matByName.mat_ration_uv) {
            matByName.mat_ration_uv.color.set(g);
            setDayEmissive(matByName.mat_ration_uv, g, 0.10);
            setNightEmissive(matByName.mat_ration_uv, g, 1.35);
        }
    });

    // 1. Primary Backing Folio & Leather Spine
    const backGeo = makeRoundedBox(L.backW, L.backH, L.backD, 0.005 * S, 2, 2.3);
    const backMesh = markNamedPart(makeMesh('ration_backing_sheet', backGeo, matBacking));
    backMesh.position.set(0, L.backH * 0.5, 0);
    animGroup.add(backMesh);
    backGeo.dispose();

    mountSurfaceDecal('ration_back_print_decal', backMesh, matBackDecal, [L.backW * 0.58, L.backD * 0.56], {
        face: '-y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const spineGeo = makeRoundedBox(L.spineW, L.backH + 0.006 * S, L.backD + 0.004 * S, 0.005 * S, 2, 2.3);
    const spineMesh = markNamedPart(makeMesh('ration_folio_spine_band', spineGeo, matSpine));
    spineMesh.position.set(-L.backW * 0.5 + L.spineW * 0.42, (L.backH + 0.006 * S) * 0.5, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const uvStripGeo = makeRoundedBox(0.010 * S, 0.004 * S, L.backD * 0.56, 0.002 * S, 1, 2.2);
    const uvStripMesh = markNamedPart(makeMesh('ration_uv_seal_strip', uvStripGeo, matUv, false));
    uvStripMesh.position.set(-L.backW * 0.5 + L.spineW * 0.44, L.backH + 0.0075 * S, 0);
    animGroup.add(uvStripMesh);
    uvStripGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [ri, rz] of [[1, -L.backD * 0.36], [2, L.backD * 0.36]]) {
        const riv = makeMesh(`ration_spine_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(-L.backW * 0.5 + L.spineW * 0.44, L.backH + 0.007 * S, rz);
        riv.scale.set(1.0, 0.55, 1.0);
        animGroup.add(riv);
    }

    // Corner brass protector guards on right corners of backing folio
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.backH + 0.005 * S, 0.030 * S, 0.003 * S, 2, 2.2));
    for (const [gName, gz] of [['ration_corner_guard_br', L.backD * 0.5 - 0.014 * S], ['ration_corner_guard_tr', -L.backD * 0.5 + 0.014 * S]]) {
        const guard = makeMesh(gName, guardGeo, matBrass);
        guard.position.set(L.backW * 0.5 - 0.014 * S, (L.backH + 0.005 * S) * 0.5, gz);
        animGroup.add(guard);
    }
    guardGeo.dispose();

    // Brass eyelet grommet near top-right corner of backing folio
    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGrommet * 0.52, 0], [L.rGrommet, 0], [L.rGrommet, 0.006 * S],
        [L.rGrommet * 0.52, 0.006 * S], [L.rGrommet * 0.52, 0]
    ], 14));
    const grommetMesh = makeMesh('ration_grommet_ring', grommetGeo, matBrass);
    grommetMesh.position.set(L.backW * 0.5 - 0.044 * S, L.backH - 0.001 * S, -L.backD * 0.5 + 0.034 * S);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    // 2. Intermediate Receipt Slip
    const slipGeo = makeRoundedBox(L.slipW, L.slipH, L.slipD, 0.003 * S, 2, 2.2);
    const slipMesh = makeMesh('ration_under_sheet', slipGeo, matSlip);
    slipMesh.position.set(L.cardOffsetX - 0.006 * S, L.backH + L.slipH * 0.5, L.cardOffsetZ - 0.006 * S);
    slipMesh.rotation.y = 0.032;
    animGroup.add(slipMesh);
    slipGeo.dispose();

    // 3. Main Stamped Ration Card + Perforated Tear-Off Coupon Stubs
    const cardGroup = makeGroup('ration_card_layer');
    cardGroup.position.set(L.cardOffsetX, 0, L.cardOffsetZ);
    cardGroup.rotation.y = -0.022;
    animGroup.add(cardGroup);

    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.0035 * S, 2, 2.3);
    const mainCardMesh = markNamedPart(makeMesh('ration_main_card', cardGeo, matPaper));
    mainCardMesh.position.set(0, cardBaseY + L.cardH * 0.5, 0);
    cardGroup.add(mainCardMesh);
    cardGeo.dispose();

    mountSurfaceDecal('ration_card_print_decal', mainCardMesh, matPrintDecal, [L.cardW * 0.92, L.cardD * 0.90], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardGroup
    });

    const stubSpanZ = L.cardD * 0.84;
    const stubGap = 0.009 * S;
    const stubD = (stubSpanZ - stubGap * (L.couponCount - 1)) / L.couponCount;
    const stubH = L.cardH * 0.82;
    const stubGeo = makeRoundedBox(L.stubW, stubH, stubD, 0.0025 * S, 2, 2.2);
    for (let i = 0; i < L.couponCount; i++) {
        const zCenter = -stubSpanZ * 0.5 + stubD * 0.5 + i * (stubD + stubGap);
        const stub = makeMesh(`ration_coupon_stub_${i + 1}`, stubGeo, matPaper);
        const isLast = i === L.couponCount - 1;
        stub.position.set(
            L.cardW * 0.5 + L.stubW * 0.5 - L.stubEmbed,
            cardBaseY + L.cardH * 0.5 + (isLast ? 0.0025 * S : 0),
            zCenter
        );
        if (isLast) stub.rotation.z = 0.11;
        cardGroup.add(stub);
    }
    stubGeo.dispose();

    // 4. Chunky Brass Binder Clip on Top-Left Edge of Card Stack
    const clipGroup = makeGroup('ration_binder_clip');
    clipGroup.position.set(-L.cardW * 0.28, cardTopY, -L.cardD * 0.5 + 0.006 * S);
    cardGroup.add(clipGroup);

    const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.3));
    const clipBody = markNamedPart(makeMesh('ration_clip_body', clipBodyGeo, matBrass));
    clipBody.position.set(0, 0.005 * S, 0.008 * S);
    clipGroup.add(clipBody);
    clipBodyGeo.dispose();

    const clipLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.026 * S, 0.012 * S, 0.003 * S, 2, 2.2));
    const clipLip = makeMesh('ration_clip_lip', clipLipGeo, matBrass);
    clipLip.position.set(0, -0.002 * S, -0.009 * S);
    clipGroup.add(clipLip);
    clipLipGeo.dispose();

    const wirePtsL = [
        [-0.018 * S, 0.010 * S, 0.004 * S],
        [-0.026 * S, 0.022 * S, -0.020 * S],
        [-0.014 * S, 0.028 * S, -0.044 * S],
        [0.014 * S, 0.028 * S, -0.044 * S],
        [0.026 * S, 0.022 * S, -0.020 * S],
        [0.018 * S, 0.010 * S, 0.004 * S]
    ];
    const wireGeoTop = makeTaperedTube(wirePtsL, L.rWire, 14, 8, { profile: 'round' });
    clipGroup.add(makeMesh('ration_clip_wire_l', wireGeoTop, matBrass));
    wireGeoTop.dispose();

    const wirePtsR = [
        [-0.014 * S, 0.008 * S, 0.014 * S],
        [-0.022 * S, 0.014 * S, 0.038 * S],
        [-0.010 * S, 0.016 * S, 0.056 * S],
        [0.010 * S, 0.016 * S, 0.056 * S],
        [0.022 * S, 0.014 * S, 0.038 * S],
        [0.014 * S, 0.008 * S, 0.014 * S]
    ];
    const wireGeoFront = makeTaperedTube(wirePtsR, L.rWire, 14, 8, { profile: 'round' });
    clipGroup.add(makeMesh('ration_clip_wire_r', wireGeoFront, matBrass));
    wireGeoFront.dispose();

    for (const [ci, cx] of [[1, -0.022 * S], [2, 0.022 * S]]) {
        const cr = makeMesh(`ration_clip_rivet_${ci}`, rivetGeo, matBrass);
        cr.position.set(cx, 0.012 * S, 0.012 * S);
        cr.scale.set(1.0, 0.6, 1.0);
        clipGroup.add(cr);
    }

    // 5. Optional Embossed Crimson Wax Seal & Twin Ribbon Tails (Bottom-Right of Backing Folio)
    if (L.hasWaxSeal) {
        const waxGroup = makeGroup('ration_wax_seal_assembly');
        waxGroup.position.set(L.waxX, L.backH, L.waxZ);
        animGroup.add(waxGroup);

        const waxGeo = makeLatheProfile([
            [0, -0.002 * S], [L.rWax * 1.04, -0.002 * S], [L.rWax * 1.08, 0.005 * S],
            [L.rWax * 0.96, 0.013 * S], [L.rWax * 0.78, 0.015 * S], [L.rWax * 0.72, 0.011 * S],
            [0, 0.011 * S]
        ], 18);
        const waxMesh = markNamedPart(makeMesh('ration_wax_seal_base', waxGeo, matWax));
        waxGroup.add(waxMesh);
        waxGeo.dispose();

        const crestDiam = L.rWax * 1.32;
        mountSurfaceDecal('ration_wax_seal_crest', waxMesh, matWaxCrestDecal, [crestDiam, crestDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: waxGroup
        });

        const ribLPts = [
            [-0.008 * S, 0.005 * S, 0.010 * S],
            [-0.018 * S, 0.004 * S, 0.036 * S],
            [-0.026 * S, 0.003 * S, 0.062 * S]
        ];
        const ribLGeo = makeTaperedTube(ribLPts, [0.009 * S, 0.011 * S, 0.010 * S], 8, 6, {
            profile: 'ribbon', normalHint: [0, 1, 0], aspect: 0.30
        });
        waxGroup.add(makeMesh('ration_seal_ribbon_l', ribLGeo, matRibbon));
        ribLGeo.dispose();

        const ribRPts = [
            [0.008 * S, 0.005 * S, 0.010 * S],
            [0.018 * S, 0.004 * S, 0.032 * S],
            [0.024 * S, 0.003 * S, 0.056 * S]
        ];
        const ribRGeo = makeTaperedTube(ribRPts, [0.009 * S, 0.011 * S, 0.010 * S], 8, 6, {
            profile: 'ribbon', normalHint: [0, 1, 0], aspect: 0.30
        });
        waxGroup.add(makeMesh('ration_seal_ribbon_r', ribRGeo, matRibbon));
        ribRGeo.dispose();
    }

    // 6. Optional Turned Hardwood & Brass Official Hand-Stamp (Top-Right of Backing Folio)
    if (L.hasStampProp) {
        const stampGroup = makeGroup('ration_hand_stamp_assembly');
        stampGroup.position.set(L.stampX, L.backH, L.stampZ);
        stampGroup.rotation.y = -0.18;
        animGroup.add(stampGroup);

        const dieH = 0.007 * S;
        const dieGeo = makeRoundedBox(L.stampPlinthW * 0.90, dieH, L.stampPlinthD * 0.90, 0.002 * S, 2, 2.2);
        const dieMesh = makeMesh('ration_stamp_die_pad', dieGeo, matRubber);
        dieMesh.position.set(0, dieH * 0.5 - 0.0015 * S, 0);
        stampGroup.add(dieMesh);
        dieGeo.dispose();

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stampPlinthW, L.stampPlinthH, L.stampPlinthD, 0.005 * S, 2, 2.3, 0.88));
        const plinthMesh = markNamedPart(makeMesh('ration_stamp_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, dieH + L.stampPlinthH * 0.5 - 0.002 * S, 0);
        stampGroup.add(plinthMesh);
        plinthGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stampPlinthW * 0.52, L.stampPlinthH * 0.48, 0.005 * S, 0.0015 * S, 1, 2.2));
        const badgeMesh = makeMesh('ration_stamp_badge', badgeGeo, matBrass);
        badgeMesh.position.set(0, dieH + L.stampPlinthH * 0.5 - 0.002 * S, L.stampPlinthD * 0.48);
        stampGroup.add(badgeMesh);
        badgeGeo.dispose();

        const ferruleBaseY = dieH + L.stampPlinthH - 0.004 * S;
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ferruleBaseY], [0.019 * S, ferruleBaseY], [0.021 * S, ferruleBaseY + 0.006 * S],
            [0.016 * S, ferruleBaseY + 0.016 * S], [0, ferruleBaseY + 0.016 * S]
        ], 14));
        stampGroup.add(makeMesh('ration_stamp_ferrule', ferruleGeo, matBrass));
        ferruleGeo.dispose();

        const handleBaseY = ferruleBaseY + 0.013 * S;
        const handleGeo = makeLatheProfile([
            [0, handleBaseY], [0.014 * S, handleBaseY], [0.011 * S, handleBaseY + L.stampHandleH * 0.28],
            [0.025 * S, handleBaseY + L.stampHandleH * 0.68], [0.024 * S, handleBaseY + L.stampHandleH * 0.88],
            [0.014 * S, handleBaseY + L.stampHandleH], [0, handleBaseY + L.stampHandleH]
        ], 16);
        stampGroup.add(markNamedPart(makeMesh('ration_stamp_handle', handleGeo, matWood)));
        handleGeo.dispose();

        const capStud = makeMesh('ration_stamp_cap_stud', rivetGeo, matBrass);
        capStud.position.set(0, handleBaseY + L.stampHandleH + 0.001 * S, 0);
        capStud.scale.set(1.6, 0.75, 1.6);
        stampGroup.add(capStud);
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, cardTopY + 0.015 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ration_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}